import { type SubmitEventHandler, useState} from "react";
import styles from "./task-form.module.css";
import classNames from "classnames";
import {ErrorMessage} from "../error-message/error-message.tsx";

export type TaskFormValues = {
    name: string;
    description: string;
    time: string;
    isPublic: boolean;
}

type Props = {
    initialValues: TaskFormValues;
    onSubmit: (values: TaskFormValues) => Promise<void>;
    onClose: () => void;
    isSubmitting: boolean;
    submitLabel: string;
    error?: string;
}

export const TaskForm = ({
    initialValues,
    onSubmit,
    onClose,
    isSubmitting,
    submitLabel,
    error
}: Props) => {
    const [taskName, setTaskName] = useState(initialValues.name);
    const [taskDescription, setTaskDescription] = useState(initialValues.description);
    const [time, setTime] = useState(initialValues.time);
    const [isPublic, setIsPublic] = useState(initialValues.isPublic);

    const [isSubmitAttempted, setIsSubmitAttempted] = useState(false);
    const showTaskNameError = isSubmitAttempted && !taskName.trim();

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
        e.preventDefault();

        if (isSubmitting) return; // если запрос уже выполняется, выйти из обработчика и не отправлять ещё один.

        setIsSubmitAttempted(true);

        if (!taskName.trim()) return

        await onSubmit({
            name: taskName.trim(),
            description: taskDescription.trim(),
            time: time || "00:00",
            isPublic
        })
    }

    return (
        <form onSubmit={handleSubmit} className={styles.root}>
            <input
                autoFocus
                type="text"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
                placeholder="Название задачи"
                aria-label="Название задачи"
                aria-invalid={showTaskNameError}
                disabled={isSubmitting}
                className={classNames(styles.field, {
                    [styles.inputError]: showTaskNameError,
                })}
            />

            {showTaskNameError && (
                <ErrorMessage>
                    Введите название задачи
                </ErrorMessage>
            )}

            <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                aria-label="Время задачи"
                disabled={isSubmitting}
                className={styles.field}
            />

            <textarea
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
                placeholder="Опишите детали задачи..."
                aria-label="Описание задачи"
                disabled={isSubmitting}
                className={styles.textarea}
            />

            <label className={styles.visibility}>
                <input
                    type="checkbox"
                    checked={isPublic}
                    onChange={(e) => setIsPublic(e.target.checked)}
                    disabled={isSubmitting}
                />
                Сделать публичной
            </label>

            <div className={styles.actions}>
                <button
                    type="button"
                    className={styles.secondaryButton}
                    onClick={onClose}
                    disabled={isSubmitting}
                >
                    Отмена
                </button>

                <button
                    type="submit"
                    className={styles.primaryButton}
                    disabled={isSubmitting}
                >
                    {submitLabel}
                </button>
            </div>

            {error && (
                <ErrorMessage>
                    {error}
                </ErrorMessage>
            )}
        </form>
    )
}