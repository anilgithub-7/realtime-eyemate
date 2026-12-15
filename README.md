# EyeMate

Object detection with spoken output, intended as an assistive tool: point it at
a photo and it tells you, aloud, what is in it.

## What is here

| | |
|---|---|
| `test.py` | FastAPI service. Accepts an uploaded image, runs YOLOv8 detection, draws boxes, and speaks the detected labels through `pyttsx3`. |
| `image-detector-app/app.js` | Expo / React Native client. Picks an image from the library and posts it to the service. |
| `yolov8n.pt` | Pretrained YOLOv8-nano weights. |

## Status, honestly

This is a **working backend and a partial client**, not a finished app.

- The detection flow is **upload-and-detect**, not live camera streaming. The
  client uses Expo's `ImagePicker`; continuous frame capture is not implemented.
- The React Native project is **not fully committed**. `image-detector-app-new`
  and `image-detector-app/image-detector-app` are submodule pointers with no
  `.gitmodules`, so they clone as empty directories, and `package.json` is
  missing while `package-lock.json` is present. The app will not install as-is.

## Running the backend

```bash
pip install fastapi uvicorn ultralytics opencv-python pillow pyttsx3
uvicorn test:app --reload
```

`POST /` an image file and it returns the annotated image, speaking the labels
on the host machine. Confidence threshold is 0.5, set in `test.py`.

Note that `pyttsx3` speaks on the **server**, so this only makes sense when the
server and the user are the same machine. Moving the speech to the client, or
returning audio over the wire, is the obvious next step.

## To finish it

1. Commit the real React Native source and a `package.json`.
2. Replace `ImagePicker` with continuous camera frames for actual live detection.
3. Return synthesised audio to the client instead of speaking server-side.
4. Rename `test.py` to `app.py`. Anything named `test_*.py` or `test.py` gets
   collected by pytest, which tries to import it and starts loading YOLO
   weights during a test run.

## Licence — AGPL-3.0, and why

This project is licensed under the **GNU Affero General Public License v3.0**.
See [LICENSE](LICENSE).

That is not a preference; it is a consequence. `test.py` imports
`ultralytics`, the YOLOv8 package, which is **AGPL-3.0**, and this repository
bundles `yolov8n.pt`. AGPL is copyleft, and its network clause reaches software
offered to users over a network — so a service derived from it generally has to
be offered under the same terms.

An MIT licence was added here at one point and then removed, because MIT over
an AGPL dependency would have been a false statement about what a user is
permitted to do. The repository then sat unlicensed, which is its own problem:
no licence means no permission at all, so nobody could legally use it.

If this ever needs to be permissively licensed, the route is to drop
`ultralytics` for an Apache- or BSD-licensed detector, not to relabel this one.
