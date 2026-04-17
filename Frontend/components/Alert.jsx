const Alert = ({ msg }) => {
  return msg ? <p style={{ color: "red" }}>{msg}</p> : null;
};
export default Alert;