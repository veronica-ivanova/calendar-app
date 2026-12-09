import type {Task, TaskRequest} from "../../types/types.ts";
import {useUpdateTaskMutation} from "../../redux/services/api.ts";
import {createISOString, getDateKey, getTime} from "../../utils/date.ts";
import {TaskForm, type TaskFormValues} from "../task-form/task-form.tsx";

type Props = {
    task: Task;
    onClose: () => void;
}
export const TaskEditForm = ({task, onClose} : Props) => {
    const [
        updateTask,
        {
            isLoading: isUpdating,
            isError: isUpdateError
        }
    ] = useUpdateTaskMutation();

    const handleUpdateTask = async (values: TaskFormValues) => {
        const changes: TaskRequest = {
            name: values.name,
            description: values.description,
            date: createISOString(
                getDateKey(new Date(task.date)),
                values.time
            ),
            visibility: values.isPublic ? "PUBLIC" : "PRIVATE",
        }
        try {
            await updateTask({id: task.id, changes}).unwrap();
            onClose();
        } catch (error) {
            console.error("Не удалось обновить задачу:", error);
        }
    };
    return (
        <TaskForm
            initialValues={{
                name: task.name,
                description: task.description,
                time: getTime(task.date),
                isPublic: task.visibility === "PUBLIC",
            }}
            onSubmit={handleUpdateTask}
            onClose={onClose}
            isSubmitting={isUpdating}
            submitLabel={isUpdating ? "Сохранение..." : "Сохранить задачу"}
            error={
                isUpdateError
                    ? "Не удалось обновить задачу. Попробуйте позже."
                    : undefined
            }
        />
    );
}