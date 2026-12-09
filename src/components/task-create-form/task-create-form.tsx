import type {TaskRequest} from "../../types/types.ts";
import {useCreateTaskMutation} from "../../redux/services/api.ts";
import {createISOString} from "../../utils/date.ts";
import {TaskForm, type TaskFormValues} from "../task-form/task-form.tsx";

type Props ={
    selectedDate: string;
    onClose: () => void;
}
export const TaskCreateForm = ({
    selectedDate,
    onClose
} : Props) => {
    const [
        createTask,
        {
            isLoading: isCreating,
            isError: isCreateError
        }
    ] = useCreateTaskMutation();

    const handleCreateTask = async (values: TaskFormValues) => {
        const newTask: TaskRequest = {
            name: values.name,
            description: values.description,
            date: createISOString(selectedDate, values.time),
            visibility: values.isPublic ? "PUBLIC" : "PRIVATE",
        }

        try {
            await createTask(newTask).unwrap();
            onClose();
        } catch (error) {
            console.error("Не удалось создать задачу", error)
        }
    }
    return (
        <TaskForm
            initialValues={{
                name: "",
                description: "",
                time: "12:00",
                isPublic: false
            }}
            onSubmit={handleCreateTask}
            onClose={onClose}
            isSubmitting={isCreating}
            submitLabel={isCreating ? "Создание..." : "Создать задачу"}
            error={
                isCreateError
                    ? "Не удалось создать задачу. Попробуйте позже."
                    : undefined
            }
        />
    )
}