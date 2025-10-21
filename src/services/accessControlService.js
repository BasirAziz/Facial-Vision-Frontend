// This is a MOCK service to simulate API calls for access control data.
import { v4 as uuidv4 } from 'uuid';

let timeGroups = [
    { id: 'tg1', name: 'Weekday Office Hours', description: 'Mon-Fri, 9:00 AM - 5:00 PM' },
    { id: 'tg2', name: 'Weekend Staff', description: 'Sat-Sun, 10:00 AM - 4:00 PM' },
    { id: 'tg3', name: '24/7 Server Room Access', description: 'All times, all days' },
];

const getTimeGroups = async () => {
    console.log("MOCK SERVICE: Fetching time groups...");
    await new Promise(res => setTimeout(res, 500));
    return [...timeGroups];
};

const addTimeGroup = async (timeGroup) => {
    console.log("MOCK SERVICE: Adding time group...", timeGroup);
    await new Promise(res => setTimeout(res, 500));
    const newTimeGroup = { ...timeGroup, id: uuidv4() };
    timeGroups.push(newTimeGroup);
    return newTimeGroup;
};

const accessControlService = {
    getTimeGroups,
    addTimeGroup,
};

export default accessControlService;