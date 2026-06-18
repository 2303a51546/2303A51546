export const fetchNotifications = async () => {
  return [
    {
      id: 1,
      type: "Placement",
      message: "Placement Drive by TCS",
      viewed: false
    },
    {
      id: 2,
      type: "Result",
      message: "Semester Results Published",
      viewed: true
    },
    {
      id: 3,
      type: "Event",
      message: "Hackathon Registration Open",
      viewed: false
    }
  ];
};