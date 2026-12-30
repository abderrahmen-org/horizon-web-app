import { GraduationCap, Landmark, Presentation } from 'lucide-react';

// The three roles, each with the one field of its own that API.md describes.
export const ROLES = {
  student: { label: 'Student', Icon: GraduationCap, field: 'major', fieldLabel: 'Major' },
  staff: { label: 'Staff', Icon: Landmark, field: 'adminRole', fieldLabel: 'Role in the administration' },
  teacher: { label: 'Teacher', Icon: Presentation, field: 'speciality', fieldLabel: 'Speciality' },
};
