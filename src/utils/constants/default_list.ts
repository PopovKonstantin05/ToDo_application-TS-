export type ListObjectType = {
    id: number;
    name: string;
    description: string;
    checked: boolean;
};

const TODO_LIST: Array<ListObjectType> = [
    {
        id: 1,
        name: "task_1",
        description: "description_1",
        checked: false,
    },
    {
        id: 2,
        name: "task_2",
        description: "description_2",
        checked: false,
    },
    {
        id: 3,
        name: "task_3",
        description: "description_3",
        checked: true,
    },
];

export default TODO_LIST;
