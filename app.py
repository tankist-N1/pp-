from fastapi import FastAPI, UploadFile, File
from fastapi.responses import FileResponse
import uuid
import os

from counter.counter_processor import process_counter_video
from accupancy.occupancy_processor import process_occupancy_video

app = FastAPI()

UPLOAD_DIR = "uploads"
OUTPUT_DIR = "outputs"

os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(OUTPUT_DIR, exist_ok=True)


@app.post("/process/counter")
async def process_counter_endpoint(file: UploadFile = File(...)):
    input_filename = f"{uuid.uuid4()}_{file.filename}"
    input_path = os.path.join(UPLOAD_DIR, input_filename)

    with open(input_path, "wb") as f:
        f.write(await file.read())

    output_filename = f"processed_{input_filename}.mp4"
    output_path = os.path.join(OUTPUT_DIR, output_filename)

    process_counter_video(
        input_path=input_path,
        output_path=output_path,
        model_path="models/yolo11l.pt"
    )

    return FileResponse(output_path, media_type="video/mp4")


@app.post("/process/occupancy")
async def process_occupancy_endpoint(file: UploadFile = File(...)):
    input_filename = f"{uuid.uuid4()}_{file.filename}"
    input_path = os.path.join(UPLOAD_DIR, input_filename)

    with open(input_path, "wb") as f:
        f.write(await file.read())

    output_filename = f"processed_{input_filename}.mp4"
    output_path = os.path.join(OUTPUT_DIR, output_filename)

    process_occupancy_video(
        input_path=input_path,
        output_path=output_path,
        model_path="models/yolo11l.pt",
        roi_path="roi.txt"
    )

    return FileResponse(output_path, media_type="video/mp4")
