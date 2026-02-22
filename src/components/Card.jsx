/* 
  Reusable Card Component
  Props:
  - title: Card title
  - value: Main value to display
  - icon: Icon/emoji to display
  - color: Background color theme
*/

const Card = ({ title, value, icon, color }) => {
  return (
    <div className={`card ${color ? `card-${color}` : ''}`}>
      <div className="card-icon">{icon}</div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-value">{value}</p>
      </div>
    </div>
  );
};

export default Card;
