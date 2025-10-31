import { create } from "zustand";

// Mock data for demonstration
const mockSubjects = [
  { id: "1", name: "Mathematics", code: "MATH101", credits: 3 },
  { id: "2", name: "Physics", code: "PHY101", credits: 4 },
  { id: "3", name: "Chemistry", code: "CHEM101", credits: 3 },
];

const mockFaculty = [
  {
    id: "1",
    name: "Dr. Smith",
    department: "Mathematics",
    email: "smith@university.edu",
  },
  {
    id: "2",
    name: "Prof. Johnson",
    department: "Physics",
    email: "johnson@university.edu",
  },
  {
    id: "3",
    name: "Dr. Brown",
    department: "Chemistry",
    email: "brown@university.edu",
  },
];

const mockRooms = [
  { id: "1", name: "Room A101", capacity: 50, type: "Lecture Hall" },
  { id: "2", name: "Lab B201", capacity: 30, type: "Laboratory" },
  { id: "3", name: "Room C301", capacity: 40, type: "Classroom" },
];

const mockGroups = [
  { id: "1", name: "Group A", year: "1st Year", students: 45 },
  { id: "2", name: "Group B", year: "2nd Year", students: 38 },
  { id: "3", name: "Group C", year: "3rd Year", students: 42 },
];

const mockTimetable = {
  Monday: {
    "9:00-10:00": {
      subject: "Mathematics",
      faculty: "Dr. Smith",
      room: "Room A101",
      group: "Group A",
    },
    "10:00-11:00": {
      subject: "Physics",
      faculty: "Prof. Johnson",
      room: "Lab B201",
      group: "Group B",
    },
    "11:00-12:00": {
      subject: "Chemistry",
      faculty: "Dr. Brown",
      room: "Room C301",
      group: "Group C",
    },
  },
  Tuesday: {
    "9:00-10:00": {
      subject: "Physics",
      faculty: "Prof. Johnson",
      room: "Room A101",
      group: "Group A",
    },
    "10:00-11:00": {
      subject: "Chemistry",
      faculty: "Dr. Brown",
      room: "Lab B201",
      group: "Group B",
    },
    "11:00-12:00": {
      subject: "Mathematics",
      faculty: "Dr. Smith",
      room: "Room C301",
      group: "Group C",
    },
  },
  Wednesday: {
    "9:00-10:00": {
      subject: "Chemistry",
      faculty: "Dr. Brown",
      room: "Room A101",
      group: "Group A",
    },
    "10:00-11:00": {
      subject: "Mathematics",
      faculty: "Dr. Smith",
      room: "Lab B201",
      group: "Group B",
    },
    "11:00-12:00": {
      subject: "Physics",
      faculty: "Prof. Johnson",
      room: "Room C301",
      group: "Group C",
    },
  },
  Thursday: {
    "9:00-10:00": {
      subject: "Mathematics",
      faculty: "Dr. Smith",
      room: "Room A101",
      group: "Group A",
    },
    "10:00-11:00": {
      subject: "Physics",
      faculty: "Prof. Johnson",
      room: "Lab B201",
      group: "Group B",
    },
    "11:00-12:00": {
      subject: "Chemistry",
      faculty: "Dr. Brown",
      room: "Room C301",
      group: "Group C",
    },
  },
  Friday: {
    "9:00-10:00": {
      subject: "Physics",
      faculty: "Prof. Johnson",
      room: "Room A101",
      group: "Group A",
    },
    "10:00-11:00": {
      subject: "Chemistry",
      faculty: "Dr. Brown",
      room: "Lab B201",
      group: "Group B",
    },
    "11:00-12:00": {
      subject: "Mathematics",
      faculty: "Dr. Smith",
      room: "Room C301",
      group: "Group C",
    },
  },
};

export const useTimetableStore = create((set, get) => ({
  // Data arrays
  subjects: mockSubjects,
  faculty: mockFaculty,
  rooms: mockRooms,
  groups: mockGroups,
  timetable: mockTimetable,

  // Generation parameters
  generationParams: {
    populationSize: 100,
    mutationRate: 0.1,
    crossoverRate: 0.8,
    maxGenerations: 500,
    elitismRate: 0.2,
  },

  // Generation state
  isGenerating: false,
  generationProgress: 0,
  currentGeneration: 0,
  bestFitness: 0,

  // UI state
  selectedDataType: "subjects", // subjects, faculty, rooms, groups

  // Actions for subjects
  addSubject: (subject) =>
    set((state) => ({
      subjects: [...state.subjects, { ...subject, id: Date.now().toString() }],
    })),

  updateSubject: (id, updatedSubject) =>
    set((state) => ({
      subjects: state.subjects.map((subject) =>
        subject.id === id ? { ...subject, ...updatedSubject } : subject,
      ),
    })),

  deleteSubject: (id) =>
    set((state) => ({
      subjects: state.subjects.filter((subject) => subject.id !== id),
    })),

  // Actions for faculty
  addFaculty: (facultyMember) =>
    set((state) => ({
      faculty: [
        ...state.faculty,
        { ...facultyMember, id: Date.now().toString() },
      ],
    })),

  updateFaculty: (id, updatedFaculty) =>
    set((state) => ({
      faculty: state.faculty.map((member) =>
        member.id === id ? { ...member, ...updatedFaculty } : member,
      ),
    })),

  deleteFaculty: (id) =>
    set((state) => ({
      faculty: state.faculty.filter((member) => member.id !== id),
    })),

  // Actions for rooms
  addRoom: (room) =>
    set((state) => ({
      rooms: [...state.rooms, { ...room, id: Date.now().toString() }],
    })),

  updateRoom: (id, updatedRoom) =>
    set((state) => ({
      rooms: state.rooms.map((room) =>
        room.id === id ? { ...room, ...updatedRoom } : room,
      ),
    })),

  deleteRoom: (id) =>
    set((state) => ({
      rooms: state.rooms.filter((room) => room.id !== id),
    })),

  // Actions for groups
  addGroup: (group) =>
    set((state) => ({
      groups: [...state.groups, { ...group, id: Date.now().toString() }],
    })),

  updateGroup: (id, updatedGroup) =>
    set((state) => ({
      groups: state.groups.map((group) =>
        group.id === id ? { ...group, ...updatedGroup } : group,
      ),
    })),

  deleteGroup: (id) =>
    set((state) => ({
      groups: state.groups.filter((group) => group.id !== id),
    })),

  // Actions for generation parameters
  updateGenerationParams: (params) =>
    set((state) => ({
      generationParams: { ...state.generationParams, ...params },
    })),

  // Actions for timetable generation
  startGeneration: () => {
    set({
      isGenerating: true,
      generationProgress: 0,
      currentGeneration: 0,
      bestFitness: 0,
    });

    // Simulate genetic algorithm progress
    const interval = setInterval(() => {
      const state = get();
      const newGeneration = state.currentGeneration + 1;
      const newProgress =
        (newGeneration / state.generationParams.maxGenerations) * 100;
      const newFitness = Math.min(100, state.bestFitness + Math.random() * 5);

      if (
        newGeneration >= state.generationParams.maxGenerations ||
        newFitness >= 95
      ) {
        clearInterval(interval);
        set({
          isGenerating: false,
          generationProgress: 100,
          currentGeneration: state.generationParams.maxGenerations,
          bestFitness: Math.max(95, newFitness),
        });
      } else {
        set({
          currentGeneration: newGeneration,
          generationProgress: newProgress,
          bestFitness: newFitness,
        });
      }
    }, 50); // Update every 50ms for smooth animation
  },

  // Actions for timetable manipulation
  updateTimetableSlot: (day, timeSlot, slotData) =>
    set((state) => ({
      timetable: {
        ...state.timetable,
        [day]: {
          ...state.timetable[day],
          [timeSlot]: slotData,
        },
      },
    })),

  // UI actions
  setSelectedDataType: (type) => set({ selectedDataType: type }),
}));
