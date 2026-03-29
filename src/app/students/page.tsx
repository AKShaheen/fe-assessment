import { Suspense } from "react";
import StudentsView from "@/components/student";
import { StudentViewLoading } from "@/components/student/StudentListStates";
import StudentViewHeader from "@/components/student/StudentViewHeader";

export default function StudentsPage() {
  return (
    <div>
      <StudentViewHeader schoolName="School Name" />
    <Suspense fallback={<StudentViewLoading />}>
        <StudentsView />
      </Suspense>
    </div>
  );
}
