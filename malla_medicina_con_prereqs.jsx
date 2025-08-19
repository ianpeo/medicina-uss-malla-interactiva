import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";

// Plan de estudios completo con códigos y prerrequisitos (según decreto USS)
const curriculum = {
  // --- 1er Año ---
  "1er Año": {
    "Semestre 1": [
      { code: "DBIO1079", name: "Biología Celular", prereqs: [] },
      { code: "DQUII044", name: "Química General y Orgánica", prereqs: [] },
      { code: "DMAENDOS", name: "Bases Físico-Matemáticas de la Medicina", prereqs: [] },
      { code: "MEDIAD01", name: "Bases y Fundamentos de la Medicina", prereqs: [] },
      { code: "MEDIAD02", name: "Integración ABP I", prereqs: [] },
      { code: "ASIGESAPOL", name: "Estrategias para el Aprendizaje", prereqs: [] }
    ],
    "Semestre 2": [
      { code: "DBIO1080", name: "Biología Molecular y Genética", prereqs: ["DBIO1079"] },
      { code: "DBIO1088", name: "Bioquímica General", prereqs: ["DQUII044"] },
      { code: "MEDIN005", name: "Soporte Básico Vital, Primeros Auxilios y Principios de Enfermería", prereqs: [] },
      { code: "MEDIB001", name: "Historia de la Medicina Universal y Chilena", prereqs: [] },
      { code: "MEDIB005", name: "Morfología Integrada y Orientada a la Práctica Médica I", prereqs: ["MEDIAD02"] },
      { code: "MEDIB002", name: "Integración ABP II", prereqs: ["MEDIAD02"] },
      { code: "FASO001", name: "Antropología", prereqs: [] }
    ]
  },
  // --- 2do Año ---
  "2do Año": {
    "Semestre 3": [
      { code: "DMAEEDOA", name: "Bioestadística y MBE", prereqs: [] },
      { code: "DBIO1081", name: "Microbiología Médica", prereqs: ["DBIO1079", "DBIO1080"] },
      { code: "MEDIC001", name: "Fisiología Médica", prereqs: ["DBIO1079", "DBIO1080", "DBIO1088"] },
      { code: "MEDICO0A", name: "Psicología Aplicada a la Medicina General y al Médico", prereqs: [] },
      { code: "MEDICO02", name: "Morfología Integrada y Orientada a la Práctica Médica II", prereqs: ["MEDIB005"] },
      { code: "MS0002", name: "Ética", prereqs: [] }
    ],
    "Semestre 4": [
      { code: "MEDIC003", name: "Fisiopatología Médica", prereqs: ["MEDIC001"] },
      { code: "DSPU002", name: "Salud Poblacional", prereqs: [] },
      { code: "MEDIC004", name: "Morfología Integrada y Orientada a la Práctica Médica III", prereqs: ["MEDICO02"] },
      { code: "MEDID005", name: "Razonamiento Médico-Clínico I", prereqs: [] },
      { code: "ELEF01", name: "Electivo de Formación Integral I", prereqs: [] },
      { code: "ELEF02", name: "Electivo de Formación Integral II", prereqs: [] },
      { code: "ELEF03", name: "Electivo de Formación Integral III", prereqs: [] }
    ]
  },
  // --- 3er Año ---
  "3er Año": {
    "Semestre 5": [
      { code: "MEDIED01", name: "Semiología I", prereqs: [] },
      { code: "MEDIED02", name: "Patología Médica", prereqs: ["MEDIC003"] },
      { code: "DSPU003", name: "Epidemiología", prereqs: [] },
      { code: "PSPU005", name: "Bioética", prereqs: [] }
    ],
    "Semestre 6": [
      { code: "MEDIFO01", name: "Semiología II", prereqs: ["MEDIED01"] },
      { code: "DBIO1082", name: "Farmacología General", prereqs: ["MEDIC001"] },
      { code: "DSPU005", name: "Metodología de la Investigación", prereqs: [] },
      { code: "ENFESD01", name: "Salud Digital", prereqs: [] },
      { code: "MEDIFO02", name: "Razonamiento Médico-Clínico II", prereqs: ["MEDID005"] }
    ]
  },
  // --- 4to Año ---
  "4to Año": {
    "Semestre 7": [
      { code: "MEDIGO01", name: "Medicina Interna I", prereqs: ["MEDIFO01", "MEDIFO02"] },
      { code: "MEDIGO02", name: "Cirugía I", prereqs: ["MEDIFO01"] },
      { code: "MEDIGO03", name: "Psiquiatría I", prereqs: [] },
      { code: "MEDIGO04", name: "Salud Pueblos Originarios y Migrantes", prereqs: [] }
    ],
    "Semestre 8": [
      { code: "MEDIHO01", name: "Medicina Interna II", prereqs: ["MEDIGO01"] },
      { code: "MEDIMO02", name: "Cirugía II", prereqs: ["MEDIGO02"] },
      { code: "MEDIHO03", name: "Psiquiatría II", prereqs: ["MEDIGO03"] },
      { code: "MEDIMO04", name: "Medicina Legal, Responsabilidad Médica y Obligaciones Profesionales", prereqs: [] }
    ]
  },
  // --- 5to Año ---
  "5to Año": {
    "Semestre 9": [
      { code: "MEDINO2", name: "Pediatría I", prereqs: [] },
      { code: "MEDIM02", name: "Ginecología y Obstetricia I", prereqs: [] },
      { code: "MEDIO03", name: "Especialidades I", prereqs: [] },
      { code: "MEDIOD4", name: "Medicina Familiar y Comunitaria", prereqs: [] },
      { code: "MEDIOD5", name: "Cuidados Paliativos y del Fin de la Vida", prereqs: [] },
      { code: "DSPU010", name: "Salud Poblacional Aplicada a la Medicina", prereqs: [] }
    ],
    "Semestre 10": [
      { code: "MEDIJ002", name: "Pediatría II", prereqs: ["MEDINO2"] },
      { code: "MEDIJ003", name: "Ginecología y Obstetricia II", prereqs: ["MEDIM02"] },
      { code: "MEDIJ004", name: "Especialidades II", prereqs: ["MEDIO03"] },
      { code: "MEDIJ005", name: "Medicina de Urgencia y Trauma", prereqs: [] },
      { code: "MEDIJ006", name: "Razonamiento Médico-Clínico III", prereqs: ["MEDIFO02"] }
    ]
  },
  // --- 6to Año ---
  "6to Año": {
    "Semestre 11": [
      { code: "MEDIL001", name: "Internado de Medicina Interna", prereqs: ["MEDIHO01"] },
      { code: "MEDIL002", name: "Internado de Pediatría", prereqs: ["MEDINO2"] }
    ],
    "Semestre 12": [
      { code: "MEDIL003", name: "Internado de Salud Mental", prereqs: ["MEDIHO03"] },
      { code: "MEDIL004", name: "Internado de Medicina Familiar", prereqs: ["MEDIOD4"] },
      { code: "ENMEDI01", name: "Internado Electivo I", prereqs: [] }
    ]
  },
  // --- 7mo Año ---
  "7mo Año": {
    "Semestre 13": [
      { code: "MEDIM001", name: "Internado de Especialidades de la Medicina Interna", prereqs: ["MEDIL001"] },
      { code: "MEDIM002", name: "Internado de Cirugía y Urología", prereqs: ["MEDIMO02"] },
      { code: "ENMEDI02", name: "Internado Electivo II", prereqs: [] }
    ],
    "Semestre 14": [
      { code: "MEDIN001", name: "Internado de Ginecología y Obstetricia", prereqs: ["MEDIJ003"] },
      { code: "MEDIN002", name: "Internado de Medicina de Urgencia y Traumatología", prereqs: ["MEDIJ005"] },
      { code: "MEDIN003", name: "Razonamiento Médico-Clínico IV", prereqs: ["MEDIJ006"] }
    ]
  }
};

const semesterColors = [
  "bg-blue-100 border-blue-400",
  "bg-purple-100 border-purple-400",
  "bg-yellow-100 border-yellow-400",
  "bg-pink-100 border-pink-400",
  "bg-indigo-100 border-indigo-400",
  "bg-red-100 border-red-400",
  "bg-teal-100 border-teal-400"
];

export default function MallaMedicina() {
  const [completed, setCompleted] = useState([]);
  const [courseGrades, setCourseGrades] = useState({});
  const [studentName, setStudentName] = useState("");

  const isCourseUnlocked = (course) =>
    course.prereqs.length === 0 || course.prereqs.every((p) => completed.includes(p));

  const toggleCourse = (course) => {
    if (!isCourseUnlocked(course)) return;
    setCompleted((prev) =>
      prev.includes(course.code)
        ? prev.filter((c) => c !== course.code)
        : [...prev, course.code]
    );
  };

  const handleCourseGradeChange = (course, value) => {
    setCourseGrades((prev) => ({ ...prev, [course.code]: parseFloat(value) || 0 }));
  };

  const totalCourses = Object.values(curriculum)
    .flatMap(Object.values)
    .flat().length;
  const progress = (completed.length / totalCourses) * 100;

  const semesterAverages = {};
  Object.entries(curriculum).forEach(([year, semesters]) => {
    Object.entries(semesters).forEach(([semester, courses]) => {
      const notas = courses.map((c) => courseGrades[c.code]).filter((n) => n > 0);
      semesterAverages[semester] =
        notas.length > 0
          ? (notas.reduce((a, b) => a + b, 0) / notas.length).toFixed(2)
          : 0;
    });
  });

  const allNotas = Object.values(courseGrades).filter((n) => n > 0);
  const annualAverage =
    allNotas.length > 0
      ? (allNotas.reduce((a, b) => a + b, 0) / allNotas.length).toFixed(2)
      : 0;

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold text-center">Progreso en la Carrera de Medicina</h1>
      <div className="flex justify-center mt-4">
        <Input
          type="text"
          placeholder="Nombre del estudiante"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          className="w-80 text-center"
        />
      </div>

      <Progress value={progress} className="w-full h-4 mt-6" />
      <p className="text-center">{completed.length} / {totalCourses} ramos completados ({progress.toFixed(1)}%)</p>

      {Object.entries(curriculum).map(([year, semesters], yearIndex) => (
        <div key={year} className="space-y-6">
          <h2 className="text-2xl font-semibold mt-6">{year}</h2>
          {Object.entries(semesters).map(([semester, courses], semesterIndex) => (
            <div key={semester} className="space-y-4 p-4 rounded-lg shadow-md bg-white">
              <div className={`flex items-center justify-between border-b-2 pb-2 ${semesterColors[(yearIndex + semesterIndex) % semesterColors.length]}`}>
                <h3 className="text-xl font-medium">{semester}</h3>
                <span className="text-sm">Promedio: {semesterAverages[semester]}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {courses.map((course) => {
                  const unlocked = isCourseUnlocked(course);
                  return (
                    <motion.div whileTap={{ scale: unlocked ? 0.95 : 1 }} key={course.code}>
                      <Card
                        onClick={() => toggleCourse(course)}
                        className={`cursor-pointer transition-all duration-200 ${
                          completed.includes(course.code)
                            ? "bg-green-200 border-green-500"
                            : unlocked
                            ? "hover:bg-gray-100"
                            : "bg-gray-200 border-gray-400 opacity-50 cursor-not-allowed"
                        }`}
                      >
                        <CardContent className="p-4 text-sm font-medium text-center space-y-2">
                          <div>{course.name}</div>
                          <div className="text-xs text-gray-500">{course.code}</div>
                          <Input
                            type="number"
                            step="0.1"
                            min="1"
                            max="7"
                            value={courseGrades[course.code] || ""}
                            onChange={(e) => handleCourseGradeChange(course, e.target.value)}
                            placeholder="Nota"
                            className="w-20 mx-auto text-center"
                            disabled={!unlocked}
                          />
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ))}

      <div className="mt-8 p-4 border rounded-xl shadow bg-gray-50 text-center">
        <h2 className="text-xl font-semibold">Promedio General</h2>
        <p className="text-2xl font-bold">{annualAverage}</p>
      </div>
    </div>
  );
}
