/*
Тестовое задание №2. SQL
Задача: Получить сотрудников всех нижестоящих подразделений от подразделения 
сотрудника "Сотрудник 1" (id 710253) с возрастом менее 40 лет.
Исключить подразделения с id 100055 и 100059.
Сортировать по возрастанию уровня вложенности подразделения.
*/

SET STATISTICS TIME ON;

WITH EmployeeSubdivision AS (
    SELECT subdivision_id
    FROM collaborators
    WHERE id = 710253
),
SubdivisionHierarchy AS (
    SELECT 
        s.id,
        s.name,
        s.parent_id,
        1 AS sub_level
    FROM subdivisions s
    INNER JOIN EmployeeSubdivision es ON s.parent_id = es.subdivision_id
    WHERE s.id NOT IN (100055, 100059)
    
    UNION ALL
    
    SELECT 
        s.id,
        s.name,
        s.parent_id,
        sh.sub_level + 1
    FROM subdivisions s
    INNER JOIN SubdivisionHierarchy sh ON s.parent_id = sh.id
    WHERE s.id NOT IN (100055, 100059)
),
EmployeeCounts AS (
    SELECT 
        subdivision_id,
        COUNT(*) AS colls_count
    FROM collaborators
    GROUP BY subdivision_id
)

SELECT 
    c.id,
    c.name,
    sh.name AS sub_name,
    sh.id AS sub_id,
    sh.sub_level,
    ISNULL(ec.colls_count, 0) AS colls_count
FROM SubdivisionHierarchy sh
INNER JOIN collaborators c ON c.subdivision_id = sh.id
LEFT JOIN EmployeeCounts ec ON ec.subdivision_id = sh.id
WHERE c.age < 40
ORDER BY sh.sub_level ASC, sh.id ASC, c.id ASC;

SET STATISTICS TIME OFF;

/*
======================================================================================
РЕЗУЛЬТАТЫ ВЫПОЛНЕНИЯ ЗАПРОСА
======================================================================================

Время работы SQL Server:
Время ЦП = 0 мс, затраченное время = 3 мс.

Количество записей: 10

Результирующая таблица:
*/

id	    name	      sub_name	            sub_id	sub_level  colls_count
710261	Сотрудник 9	  Подразделение 1.1	    100053	1	       2
710262	Сотрудник 10  Подразделение 1.1	    100053	1	       2
710263	Сотрудник 11  Подразделение 1.2	    100054	1	       2
710264	Сотрудник 12  Подразделение 1.2	    100054	1	       2
710267	Сотрудник 15  Подразделение 1.1.1	100058	2	       2
710268	Сотрудник 16  Подразделение 1.1.1	100058	2	       2
710271	Сотрудник 19  Подразделение 1.2.1	100060	2	       3
710272	Сотрудник 20  Подразделение 1.2.1	100060	2	       3
710273	Сотрудник 21  Подразделение 1.2.1	100060	2	       3
710276	Сотрудник 24  Подразделение 1.2.1.1	100061	3	       3

