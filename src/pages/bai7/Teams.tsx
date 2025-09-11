import { Outlet } from "react-router-dom";

export default function Teams() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Teams Page</h1>
      <Outlet />
    </div>
  );
}
