import { useSelector } from "react-redux";
import s from "./Statistics.module.css";
import todosSelectors from "../../redux/toDos/toDosSelectors"

export default function Statistics() {
    const total = useSelector(todosSelectors.getTotalTodoCount)
    const completed = useSelector(todosSelectors.getCompletedTodoCount)
  return (
    <div className={s.container}>
      <p className={s.item}>
        <span className={s.value}>{total}</span>
        <span className={s.label}>Total</span>
      </p>
      <p className={s.item}>
        <span className={s.value}>{completed}</span>
        <span className={s.label}>Compeleted</span>
      </p>
    </div>
  );
}
