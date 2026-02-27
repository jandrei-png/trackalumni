// DATA MANAGER - Firebase Realtime Database (FREE)

const DataManager = {
    KEYS: {
        ALUMNI: 'alumni',
        STUDENTS: 'students',
        USERS: 'users',
        CURRENT_USER: 'currentUser'
    },

    isOnline: true,

    init() {
        if (typeof window.db === 'undefined') {
            console.warn("Firebase not loaded, using localStorage");
            this.isOnline = false;
            return;
        }
        this.isOnline = true;
        console.log("DataManager ready");
    },

    // Save to cloud
    async saveAlumni(alumni) {
        localStorage.setItem(this.KEYS.ALUMNI, JSON.stringify(alumni));
        if (!this.isOnline) return;

        try {
            await window.dbSet(window.dbRef(window.db, 'alumni'), alumni);
            console.log("✅ Saved to cloud");
        } catch (error) {
            console.error("Error:", error);
        }
    },

    async saveStudents(students) {
        localStorage.setItem(this.KEYS.STUDENTS, JSON.stringify(students));
        if (!this.isOnline) return;

        try {
            await window.dbSet(window.dbRef(window.db, 'students'), students);
        } catch (error) {
            console.error("Error:", error);
        }
    },

    // Get from cloud
    async getAlumni() {
        if (!this.isOnline) return JSON.parse(localStorage.getItem(this.KEYS.ALUMNI)) || [];

        try {
            const snapshot = await window.dbGet(window.dbChild(window.dbRef(window.db), 'alumni'));
            if (snapshot.exists()) {
                const data = snapshot.val();
                localStorage.setItem(this.KEYS.ALUMNI, JSON.stringify(data));
                return data;
            }
            return [];
        } catch (error) {
            return JSON.parse(localStorage.getItem(this.KEYS.ALUMNI)) || [];
        }
    },

    async getStudents() {
        if (!this.isOnline) return JSON.parse(localStorage.getItem(this.KEYS.STUDENTS)) || [];

        try {
            const snapshot = await window.dbGet(window.dbChild(window.dbRef(window.db), 'students'));
            if (snapshot.exists()) {
                const data = snapshot.val();
                localStorage.setItem(this.KEYS.STUDENTS, JSON.stringify(data));
                return data;
            }
            return [];
        } catch (error) {
            return JSON.parse(localStorage.getItem(this.KEYS.STUDENTS)) || [];
        }
    },

    getCurrentUser() {
        const sessionData = sessionStorage.getItem('activeSession');
        if (sessionData) return JSON.parse(sessionData);
        const localData = localStorage.getItem(this.KEYS.CURRENT_USER);
        if (localData) {
            const user = JSON.parse(localData);
            sessionStorage.setItem('activeSession', localData);
            return user;
        }
        return null;
    },

    saveCurrentUser(user) {
        const sessionId = 'session_' + Date.now();
        const sessionData = { ...user, sessionId, loginTime: new Date().toISOString() };
        localStorage.setItem(this.KEYS.CURRENT_USER, JSON.stringify(sessionData));
        sessionStorage.setItem('activeSession', JSON.stringify(sessionData));
        return sessionData;
    },

    // Export for research
    async exportAllData() {
        const alumni = await this.getAlumni();
        const students = await this.getStudents();
        
        const data = {
            alumni: alumni,
            students: students,
            exportDate: new Date().toISOString()
        };
        
        const dataStr = JSON.stringify(data, null, 2);
        const blob = new Blob([dataStr], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `research_data_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        return data;
    },

    formatStrand(strand) {
        const strandMap = {
            'programming': 'TVL - Computer Programming',
            'fbs-cookery': 'TVL - FBS / Cookery',
            'animation': 'TVL - Animation',
            'beautycare': 'TVL - Beauty Care',
            'eim': 'TVL - EIM',
            'stem': 'STEM',
            'abm': 'ABM',
            'humss': 'HUMSS'
        };
        return strandMap[strand] || strand || 'N/A';
    },

    formatStatus(status) {
        const statusMap = {
            'currently-enrolled': 'Currently Enrolled in College',
            'completed-college': 'Completed College',
            'never-pursued': 'Never Pursued College'
        };
        return statusMap[status] || status || 'N/A';
    }
};

document.addEventListener('DOMContentLoaded', () => {
    DataManager.init();
});

window.DataManager = DataManager;