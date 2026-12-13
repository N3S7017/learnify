import { useNavigate } from "react-router-dom";
import { storage } from "../account/storage.js";

export function Resume() {
  const navigate = useNavigate();
  const course = storage.getItem("learnify-course");
  const lesson = storage.getItem("learnify-resume-" + course);
  if (!course || lesson == null || lesson === "") return null;
  return <button className="resume-course" onClick={()=>navigate("/lessons?language="+encodeURIComponent(course)+"&resume=1")}>
    Resume {course} · Lesson {Number(lesson)+1} →
  </button>;
}
