import cv2
from ultralytics import YOLO


def process_counter_video(
        input_path: str,
        output_path: str,
        model_path: str = "yolo11l.pt"
):
    """
    Подсчёт входящих/выходящих людей по пересечению вертикальной линии.
    Сохраняет видео с разметкой.
    """

    model = YOLO(model_path)

    cap = cv2.VideoCapture(input_path)
    if not cap.isOpened():
        raise RuntimeError("Не удалось открыть входное видео")

    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    half_width = width // 2
    fps = cap.get(cv2.CAP_PROP_FPS)

    fourcc = cv2.VideoWriter_fourcc(*"mp4v")
    writer = cv2.VideoWriter(output_path, fourcc, fps, (width, height))

    count = 0
    person_sides = {}

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        results = model.track(
            frame,
            persist=True,
            tracker="bytetrack.yaml",
            classes=[0]  # person
        )

        annotated_frame = results[0].plot()

        if results[0].boxes.id is not None:
            ids = results[0].boxes.id.cpu().numpy().astype(int)
            boxes = results[0].boxes.xyxy.cpu().numpy()

            for i, box in enumerate(boxes):
                person_id = ids[i]
                x1, y1, x2, y2 = box
                cx = int((x1 + x2) / 2)

                side = "left" if cx < half_width else "right"

                if person_id not in person_sides:
                    person_sides[person_id] = side
                else:
                    prev = person_sides[person_id]

                    # переход слева → направо
                    if prev == "left" and side == "right":
                        count += 1

                    # переход справа → налево
                    elif prev == "right" and side == "left":
                        count -= 1

                    person_sides[person_id] = side

        # линия разделения
        cv2.line(annotated_frame, (half_width, 0), (half_width, height),
                 (0, 255, 255), 2)

        # отрисовка счётчика
        cv2.putText(annotated_frame, f"Count: {count}",
                    (width - 250, 50),
                    cv2.FONT_HERSHEY_SIMPLEX, 1,
                    (0, 255, 0), 2)

        writer.write(annotated_frame)

    cap.release()
    writer.release()

    return output_path
