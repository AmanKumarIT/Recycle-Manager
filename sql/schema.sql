CREATE DATABASE IF NOT EXISTS recycling_system;
USE recycling_system;

-- Candidates table
CREATE TABLE candidates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    experience INT, -- years
    skills TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- AI evaluations table
CREATE TABLE evaluations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    candidate_id INT,
    crisis_score INT,
    sustainability_score INT,
    motivation_score INT,
    total_score INT,
    evaluated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE
);

-- Rankings table
CREATE TABLE rankings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    candidate_id INT,
    rank_position INT,
    total_score INT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE
);

-- Trigger to auto update ranking after evaluation insert
DELIMITER $$

CREATE TRIGGER update_rankings AFTER INSERT ON evaluations
FOR EACH ROW
BEGIN
    INSERT INTO rankings (candidate_id, total_score)
    VALUES (NEW.candidate_id, NEW.total_score);

    SET @rank = 0;
    UPDATE rankings r
    JOIN (
        SELECT id,
               (@rank := @rank + 1) AS new_rank
        FROM rankings
        ORDER BY total_score DESC
    ) ranked
    ON r.id = ranked.id
    SET r.rank_position = ranked.new_rank;
END$$

DELIMITER ;
