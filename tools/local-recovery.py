"""Protect or recover a local records snapshot with the current Windows account.

This stores no cloud keys and uses Windows DPAPI. Recovery needs this Windows
user profile. Keep a separate passphrase-encrypted export for portable recovery.
"""
import argparse
import ctypes
import hashlib
import json
import os
from pathlib import Path

class Blob(ctypes.Structure):
    _fields_ = [('size', ctypes.c_uint32), ('data', ctypes.POINTER(ctypes.c_ubyte))]

def protect(data, decrypt=False):
    if os.name != 'nt':
        raise RuntimeError('This local recovery format needs Windows.')
    memory = ctypes.create_string_buffer(data)
    source = Blob(len(data), ctypes.cast(memory, ctypes.POINTER(ctypes.c_ubyte)))
    result = Blob()
    crypt = ctypes.windll.crypt32
    if decrypt:
        ok = crypt.CryptUnprotectData(ctypes.byref(source), None, None, None, None, 1, ctypes.byref(result))
    else:
        ok = crypt.CryptProtectData(ctypes.byref(source), 'Canvas records', None, None, None, 1, ctypes.byref(result))
    if not ok:
        raise ctypes.WinError()
    try:
        return ctypes.string_at(result.data, result.size)
    finally:
        ctypes.windll.kernel32.LocalFree(result.data)

parser = argparse.ArgumentParser()
parser.add_argument('mode', choices=['protect', 'recover'])
parser.add_argument('source', type=Path)
parser.add_argument('destination', type=Path, nargs='?', default=Path.home() / 'Documents' / 'Websites' / 'tervixa' / 'Canvas Recovery' / '2026-10-10-before-free-pilot.dpapi')
args = parser.parse_args()
data = args.source.read_bytes()
result = protect(data, args.mode == 'recover')
if args.mode == 'protect':
    # Confirm the exact encrypted bytes can be opened before recording success.
    if protect(result, True) != data:
        raise RuntimeError('The protected copy did not match the source.')
else:
    json.loads(result)
args.destination.parent.mkdir(parents=True, exist_ok=True)
if args.destination.exists():
    raise RuntimeError('Choose a new filename; existing recovery copies are preserved.')
args.destination.write_bytes(result)
print(json.dumps({'saved': str(args.destination), 'bytes': len(result), 'sha256': hashlib.sha256(result).hexdigest()}))
