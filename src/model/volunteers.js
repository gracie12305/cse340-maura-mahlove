import db from './db.js';

const addVolunteer = async (userId, projectId) => {
    const sql = `
        INSERT INTO project_volunteers (user_id, project_id)
        VALUES ($1, $2)
        ON CONFLICT (user_id, project_id) DO NOTHING
    `;

    return await db.query(sql, [userId, projectId]);
};

const removeVolunteer = async (userId, projectId) => {
    const sql = `
        DELETE FROM project_volunteers
        WHERE user_id = $1 AND project_id = $2
    `;

    return await db.query(sql, [userId, projectId]);
};

const getVolunteerProjects = async (userId) => {
    const sql = `
        SELECT project.*
        FROM project
        INNER JOIN project_volunteers
        ON project.project_id = project_volunteers.project_id
        WHERE project_volunteers.user_id = $1
        ORDER BY project.date ASC
    `;

    const result = await db.query(sql, [userId]);
    return result.rows;
};

export {
    addVolunteer,
    removeVolunteer,
    getVolunteerProjects
};