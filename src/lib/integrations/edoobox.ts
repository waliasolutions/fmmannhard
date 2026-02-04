export type EdooboxCourse = {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate?: string;
  location: string;
  price: string;
  bookingUrl?: string;
};

export type EdooboxClient = {
  listCourses: () => Promise<EdooboxCourse[]>;
  getCourse: (id: string) => Promise<EdooboxCourse | null>;
};

export function createEdooboxClient(): EdooboxClient {
  return {
    async listCourses() {
      return [
        {
          id: 'mock-1',
          title: 'Edoobox Kurs (Stub)',
          description: 'Platzhalterdaten – Integration folgt.',
          startDate: '2024-10-12',
          location: 'Zürich',
          price: 'CHF 480.-',
          bookingUrl: '#'
        }
      ];
    },
    async getCourse(id: string) {
      const courses = await this.listCourses();
      return courses.find((course) => course.id === id) ?? null;
    }
  };
}
