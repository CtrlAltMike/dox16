"""Standalone glTF, in metres, with the origin on the underside of the base."""

import json
import struct
from pathlib import Path

import numpy as np


def export(
    model=None,
    name="School Project",
    texture="school-project.jpg",
    finish_name="Navy, copper and silver",
    roughness=0.76,
    dimensions=(None, 8, None),
):
    if model is None:
        model = np.load("output/art/art.npz")
    views = []
    access = []
    bin = bytearray()

    def append(raw):
        view = {"buffer": 0, "byteOffset": len(bin), "byteLength": len(raw)}
        bin.extend(raw)
        bin.extend(bytes(-len(bin) % 4))
        views.append(view)
        return len(views) - 1

    def field(data, kind):
        integer = kind == "SCALAR"
        buf = np.ascontiguousarray(data, dtype="<u2" if integer else "<f4")
        rec = {
            "bufferView": append(buf.tobytes()),
            "count": len(buf),
            "type": kind,
            "componentType": 5123 if integer else 5126,
        }
        views[rec["bufferView"]]["target"] = 34963 if integer else 34962
        if not access:
            rec.update(min=buf.min(0).tolist(), max=buf.max(0).tolist())
        access.append(rec)
        return len(access) - 1

    p = model["p"] * 0.0254
    assert len(p) < 65536
    for length, inches in zip(np.ptp(p, axis=0), dimensions):
        if inches is not None:
            assert abs(length - inches * 0.0254) < 1e-6
    attr = {
        "POSITION": field(p, "VEC3"),
        "NORMAL": field(model["n"], "VEC3"),
        "TEXCOORD_0": field(model["uv"], "VEC2"),
    }
    prim = {
        "attributes": attr,
        "indices": field(model["t"].ravel(), "SCALAR"),
        "material": 0,
    }
    jpg = append((Path("docs/assets") / texture).read_bytes())
    finish = {
        "baseColorTexture": {"index": 0},
        "metallicFactor": 0.0,
        "roughnessFactor": roughness,
    }
    gltf = {
        "asset": {"version": "2.0"},
        "scene": 0,
        "scenes": [{"nodes": [0]}],
        "nodes": [{"name": name, "mesh": 0}],
        "meshes": [{"name": name, "primitives": [prim]}],
        "materials": [{"name": finish_name, "pbrMetallicRoughness": finish}],
        "textures": [{"source": 0}],
        "images": [{"bufferView": jpg, "mimeType": "image/jpeg"}],
        "accessors": access,
        "bufferViews": views,
        "buffers": [{"byteLength": len(bin)}],
    }
    raw = json.dumps(gltf, separators=(",", ":")).encode()
    raw += b" " * (-len(raw) % 4)
    header = struct.pack(
        "<4sIII4s", b"glTF", 2, len(raw) + len(bin) + 28, len(raw), b"JSON"
    )
    (Path("output") / (name + ".glb")).write_bytes(
        header + raw + struct.pack("<I4s", len(bin), b"BIN\0") + bin
    )


if __name__ == "__main__":
    export()
