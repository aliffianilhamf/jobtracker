import { Route, Routes } from "react-router";
import Auth from "./pages/Auth/Auth";
import Job from "./pages/Job/Job";
import { Toaster } from "sonner";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Job />}></Route>
        <Route path="/auth" element={<Auth />} />
      </Routes>
      <Toaster />
    </>
  );
}

export default App;
