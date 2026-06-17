const files = {};

window.fs = {};

window.fs.readFile = (fileName) => {
    return new Promise((resolve) => {
        const content = files[fileName];

        const decoded = atob(content);

        const arr = new Uint8Array(decoded.length);

        for (let i = 0; i < decoded.length; i++) {
            arr[i] = decoded.charCodeAt(i);
        }

        resolve(arr);
    });
};

window.db = {};

window.db.get = (key) => {
    const value = localStorage.getItem(key);

    if (value) {
        return JSON.parse(value);
    }

    return null;
};

window.db.set = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};

window.user = {};

window.user.get = () => ({
    userId: "user-id-placeholder",
    email: "placeholder@test.com"
});

const RATES = {
    internet_new: 120,
    internet_upgrade: 60,
    mobile_new: 150,
    mobile_upgrade: 50,
    mobile_aal: 80,
    shs_new: 200,
    shs_addon: 75,
    streamplus: 30,
    tos_individual: 20,
    tos_family: 35,
    tv_new: 100,
    tv_addon: 40
};

const LS_HISTORY_KEY = 'telus_commission_history';
const LS_REP_KEY = 'telus_rep_name';

let chart = null;
let history = [];


