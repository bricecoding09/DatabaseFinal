#Table Divisions
CREATE TABLE Divisions 
(
    DivisionID NVARCHAR(5) PRIMARY KEY,
    DivisionName NVARCHAR(50) NOT NULL
)

#Table Venue
CREATE TABLE Venue 
(
    VenueID NVARCHAR(5) PRIMARY KEY,
    VenueName NVARCHAR(50),
    Location NVARCHAR(100),
    Capacity INT
)


#Table Events
CREATE TABLE Events 
(
    EventID NVARCHAR(5) PRIMARY KEY,
    EventName NVARCHAR(100) NOT NULL,
    EventDate DATE,
    Quota INT,
    Cost INT,
    Description NVARCHAR(255),
    DivisionID NVARCHAR(5),
    VenueID NVARCHAR(5),
    Status NVARCHAR(20),

    FOREIGN KEY (DivisionID) REFERENCES Divisions(DivisionID),
    FOREIGN KEY (VenueID) REFERENCES Venue(VenueID)
)

#Table History
CREATE TABLE History 
(
    HistoryID PRIMARY KEY,
    EventID NVARCHAR(5),
    Action NVARCHAR(20),
    ActionDate DATETIME DEFAULT GETDATE(),
    Detail NVARCHAR(255),

    FOREIGN KEY (EventID) REFERENCES Events(EventID)
)


#VIEW HISTORY 
CREATE VIEW History SummaryView AS
    SELECT
    H.HistoryID,
    E. EventID,
    H.Action,
    H.Detail,
    H.ActionDate
FROM History H
LEFT JOIN Events E ON H.EventID = E. EventID;

#VIEW EVENT SUMMARY
CREATE VIEW EventSummary AS
SELECT 
    E.EventID,
    E.EventName,
    E.EventDate,
    E.Quota,
    E.Cost,
    E.Description,
    E.Status,
    E.DivisionID,
    D.DivisionName,
    E.VenueID,
    V.VenueName
FROM Events E
LEFT JOIN Divisions D ON E.DivisionID = D.DivisionID
LEFT JOIN Venue V ON E.VenueID = V.VenueID



#STOREDPROCEDURE
CREATE PROCEDURE GetEvents
    @Search VARCHAR(50),
    @Status VARCHAR(20)
AS
BEGIN
    SELECT *
    FROM EventSummary
    WHERE 
        (EventName LIKE '%' + @Search + '%' OR @Search = '')
        AND (Status = @Status OR @Status = '')
    ORDER BY EventID ASC;
END;


#TRIGGER ADD EVENT
CREATE TRIGGER trg_InsertEvent
ON Events
AFTER INSERT
AS
BEGIN
    INSERT INTO History(EventID, Action, Detail)
    SELECT EventID, 'CREATE', 'New event created'
    FROM inserted;
END;


#TRIGGER UPDATE EVENT
CREATE TRIGGER trg_UpdateEvent
ON Events
AFTER UPDATE
AS
BEGIN
    INSERT INTO History(EventID, Action, Detail)
    SELECT EventID, 'UPDATE', 'Event updated'
    FROM inserted;
END;


#TRIGGER DELETE EVENT 
CREATE OR ALTER TRIGGER trg_DeleteEvent
ON Events
AFTER DELETE
AS
BEGIN
    INSERT INTO History(EventID, Action, Detail)
    SELECT EventID, 'DELETE', 'Event deleted'
    FROM deleted;
END;


USE FINALS;
CREATE USER brice FOR LOGIN brice;
ALTER ROLE db_owner ADD MEMBER brice