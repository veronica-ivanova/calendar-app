import type {Task} from "../../types/types.ts";
import {CalendarTaskItem} from "../calendar-task-item/calendar-task-item.tsx";
import styles from './calendar-task-list.module.css'
import {useState} from "react";

type Props = {
    tasks: Task[];
}

export const CalendarTaskList = ({ tasks }: Props) => {
    const [expanded, setExpanded] = useState(false);

    if (tasks.length === 0) return null;

    const hasMore = tasks.length > 5;

    const visibleTasks =
        hasMore && !expanded
            ? tasks.slice(0, 4)
            : tasks;

    return (
        <div className={styles.root}>
            <div
                className={`${styles.list} ${
                expanded ? styles.scrollable : ""
            }`}
                 >
                {visibleTasks.map(task => (
                    <CalendarTaskItem
                        key={task.id}
                        task={task}
                    />
                ))}
            </div>

            {hasMore && !expanded && (
                <button
                    type="button"
                    className={styles.showMoreButton}
                    onClick={(event) => {
                        event.stopPropagation();
                        setExpanded(true);
                    }}
                >
                        <span className={styles.dots} aria-hidden="true">
                            <span />
                            <span />
                            <span />
                        </span>
                </button>
            )}
        </div>
    );
}