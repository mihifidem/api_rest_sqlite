const db = require('../database');

const rowToTask = (row) => ({
    id: row.id,
    title: row.title,
    descripcion: row.descripcion,
    done: !!row.done,
});

exports.getTasks = (req, res) => {
    db.all("select * from tasks order by id", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.menssage });
        res.json(rows.map(rowToTask));
    });
};


exports.getTask = (req, res) => {
    db.get("SELECT * FROM tasks WHERE id = ?", [req.params.id], (err, row) => {
        if (err) return res.status(500).json({ error: err.menssage });
        if (!row) return res.status(404).json({ error: "Tarea no encontrada" });
    });
};

exports.createTask = (req, res) => {
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ error: "Titulo obligatorio" });

    db.run(
        "INSERT INTO tasks (title,description) VALUES (?,?)", [title, description || null],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            db.get("SELECT * FROM tasks WHERE id=?", [this.lastID], (err, row) => {
                if (err) return res.status(500).json({ error: err.message });
                res.status(201).json(rowToTask(row));
            });
        })
}