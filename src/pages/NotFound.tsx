import { Link } from "react-router-dom";
import { useTitle } from "../ui.tsx";

export function NotFoundPage() {
  useTitle("Страница не найдена");
  return (
    <div className="wrap section">
      <h1>Такой страницы нет</h1>
      <p>Проверьте адрес или откройте карту сайта.</p>
      <Link className="btn btn-primary" to="/map">
        Карта сайта
      </Link>
    </div>
  );
}
