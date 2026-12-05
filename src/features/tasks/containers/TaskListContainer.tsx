
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTasks } from "../hooks/getTasks";
import type { Task } from "../../../types/task";
import TaskCard from "../components/TaskCard";
import styles from "../styles/TaskListContainer.module.css";
import { updateTask } from "../hooks/updateTask";

export default function TaskListContainer() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // タスク一覧を取得する関数
  const fetchTasks = async () => {
    const fetchedTasks = await getTasks();
    setTasks(fetchedTasks);
  };

  // コンポーネント表示時にタスク一覧を取得
  useEffect(() => {
    fetchTasks();
  }, []);

  // セレクトボックスで変更されたステータスを更新する処理
  const handleToggleStatus = async (
    taskId: Task["id"],
    newStatus: boolean
  ) => {
    await updateTask(String(taskId), { status: newStatus });

    // 更新後、タスク一覧を再取得する
    fetchTasks();
  };

  return (
    <div className={styles.container}>
      <h1>タスク一覧</h1>

      {/* 新規作成ページへのリンク */}
      <div className={styles.taskListHeader}>
        <Link to="/tasks/new" className={styles.newTaskLink}>
          新規作成
        </Link>
      </div>

      {/* タスク一覧 */}
      <div className={styles.tableContainer}>
        <div className={styles.header}>
          <div>タスク名</div>
          <div>ステータス</div>
          <div>優先度</div>
          <div>期限日</div>
        </div>

        <div className={styles.taskList}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleStatus={handleToggleStatus}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

