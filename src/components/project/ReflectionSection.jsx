import "./ReflectionSection.css";

function ReflectionSection({ items, title = "Reflection" }) {
  if (!items?.length) return null;

  return (
    <section className="reflection">
      <h2 className="reflection__title">{title}</h2>

      <ul className="reflection__list">
        {items.map((item) => (
          <li key={item} className="reflection__item">
            <p className="reflection__text">{item}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ReflectionSection;
