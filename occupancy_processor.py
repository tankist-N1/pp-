import cv2
import os
from ultralytics import YOLO
from utils import load_rois, count_people_per_roi, draw_boxes


def process_occupancy_video(input_path: str,
                            output_path: str,
                            model_path: str,
                            roi_file: str):
    """
    Обрабатывает видео:
    - детектирует людей
    - считает по ROI
    - рисует боксы
    - сохраняет новое видео
    """

    # Загружаем ROI
    rois = load_rois(roi_file)

    # Загружаем YOLO
    model = YOLO(model_path)

    # Открываем исходное видео
    cap = cv2.VideoCapture(input_path)
    if not cap.isOpened():
        raise RuntimeError("Не удалось открыть входное видео")

    fps = cap.get(cv2.CAP_PROP_FPS)
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

    # Настраиваем вывод
    fourcc = cv2.VideoWriter_fourcc(*"mp4v")
    writer = cv2.VideoWriter(output_path, fourcc, fps, (width, height))

    frame_idx = 0

    while cap.isOpened():
        ret, frame = cap.read()
        if not ret:
            break

        results = model(frame, verbose=False)
        person_boxes = []

        # Собираем боксы
        for box in results[0].boxes:
            cls_id = int(box.cls[0])
            conf = float(box.conf[0])
            if model.names[cls_id] == "person" and conf > 0.5:
                xA, yA, xB, yB = map(int, box.xyxy[0])
                person_boxes.append((xA, yA, xB, yB))

        # Считаем людей по ROI
        roi_counts = count_people_per_roi(person_boxes, rois)
        total_count = sum(roi_counts.values())

        # Рисуем боксы людей
        draw_boxes(frame, person_boxes)

        # Рисуем ROI и цифры
        for name, (x1, y1, x2, y2) in rois.items():
            cv2.rectangle(frame, (x1, y1), (x2, y2), (255, 0, 0), 2)
            cv2.putText(frame, f"{name}: {roi_counts.get(name, 0)}",
                        (x1 + 5, y1 + 25),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.8, (255, 255, 255), 2)

        # Итоговый счётчик
        cv2.putText(frame, f"Total: {total_count}", (10, 40),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.9, (0, 255, 0), 3)

        # Записываем кадр
        writer.write(frame)
        frame_idx += 1

    cap.release()
    writer.release()

    return output_path
