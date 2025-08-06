CREATE OR REPLACE PROCEDURE staff_hire_sp (
    p_staffno    IN VARCHAR2,
    p_fname      IN VARCHAR2,
    p_lname      IN VARCHAR2,
    p_position   IN VARCHAR2,
    p_sex        IN VARCHAR2,
    p_dob        IN DATE,
    p_salary     IN NUMBER,
    p_branchno   IN VARCHAR2,
    p_telephone  IN VARCHAR2,
    p_mobile     IN VARCHAR2,
    p_email      IN VARCHAR2
)
IS
BEGIN
    INSERT INTO DH_Staff (
        Staffno, fname, lname, position, sex, dob, salary, Branchno, telephone, Mobile, Email
    )
    VALUES (
        p_staffno, p_fname, p_lname, p_position, p_sex, p_dob, p_salary, p_branchno, p_telephone, p_mobile, p_email
    );
    
    COMMIT;
END;

BEGIN
  staff_hire_sp(
    p_staffno    => 'SJ88',
    p_fname      => 'Joshua',
    p_lname      => 'Gates',
    p_position   => 'Agent',
    p_sex        => 'M',
    p_dob        => TO_DATE('2003-04-20', 'YYYY-MM-DD'),
    p_salary     => 18000,
    p_branchno   => 'B003',
    p_telephone  => '555-7777',
    p_mobile     => '555-8888',
    p_email      => 'joshua.gates@dreamhome.ca'
  );
END;


SELECT * FROM DH_Staff WHERE Staffno = 'SJ88';



---------------------------------------------------------------

--update staff
CREATE OR REPLACE PROCEDURE update_staff_contact_sp (
  p_staffno   IN VARCHAR2,
  p_salary    IN NUMBER,
  p_telephone IN VARCHAR2,
  p_email     IN VARCHAR2
)
IS
BEGIN
  UPDATE DH_Staff
  SET
    salary    = p_salary,
    telephone = p_telephone,
    email     = p_email
  WHERE Staffno = p_staffno;

  COMMIT;
END;
/

--test
BEGIN
  update_staff_contact_sp(
    p_staffno   => 'JG03',
    p_salary    => 19500,
    p_telephone => '555-0000',
    p_email     => 'jgates_updated@dreamhome.ca'
  );
END;
/


----------------------------------------------------


--Branch
CREATE OR REPLACE FUNCTION get_branch_address_fn (
  p_branchno IN VARCHAR2
)
RETURN VARCHAR2
IS
  v_address VARCHAR2(255);
BEGIN
  SELECT street || ', ' || city || ', ' || postcode
  INTO v_address
  FROM DH_Branch
  WHERE branchno = p_branchno;

  RETURN v_address;
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    RETURN 'Branch not found';
END;
/

--test
SELECT get_branch_address_fn('B003') FROM dual;




---------------------------------------------------

--new branch
CREATE OR REPLACE PROCEDURE new_branch_sp (
  p_branchno IN VARCHAR2,
  p_street   IN VARCHAR2,
  p_city     IN VARCHAR2,
  p_postcode IN VARCHAR2
)
IS
BEGIN
  INSERT INTO DH_Branch (
    Branchno, street, city, postcode
  )
  VALUES (
    p_branchno, p_street, p_city, p_postcode
  );

  COMMIT;
END;
/

--test
BEGIN
  new_branch_sp(
    p_branchno => 'B999',
    p_street   => '100 Test Ave',
    p_city     => 'Toronto',
    p_postcode => 'M1T 3A1'
  );
END;
/

SELECT * FROM DH_Branch WHERE Branchno = 'B999';



------------------------------------------------------
--client insert
CREATE OR REPLACE PROCEDURE client_insert_sp (
  p_clientno IN VARCHAR2,
  p_fname    IN VARCHAR2,
  p_lname    IN VARCHAR2,
  p_telno    IN VARCHAR2,
  p_street   IN VARCHAR2,
  p_city     IN VARCHAR2,
  p_email    IN VARCHAR2,
  p_preftype IN VARCHAR2,
  p_maxrent  IN NUMBER
)
IS
BEGIN
  INSERT INTO DH_Client (
    clientno, fname, lname, telno, street, city, email, preftype, maxrent
  )
  VALUES (
    p_clientno,
    p_fname,
    p_lname,
    p_telno,
    p_street,
    p_city,
    p_email,
    p_preftype,
    p_maxrent
  );

  COMMIT;
END;
/

--test
BEGIN
  client_insert_sp(
    p_clientno => 'C900',
    p_fname    => 'Test',
    p_lname    => 'Client',
    p_telno    => '555-1111',
    p_street   => '10 Sample Rd',
    p_city     => 'Toronto',
    p_email    => 'test.client@dreamhome.ca',
    p_preftype => 'H',
    p_maxrent  => 2500
  );
END;
/

SELECT * FROM DH_Client WHERE clientno = 'C900';





------------------------------

--Client update
CREATE OR REPLACE PROCEDURE client_update_sp (
  p_clientno IN VARCHAR2,
  p_telno    IN VARCHAR2,
  p_email    IN VARCHAR2,
  p_maxrent  IN NUMBER
)
IS
BEGIN
  UPDATE DH_Client
  SET
    telno   = p_telno,
    email   = p_email,
    maxrent = p_maxrent
  WHERE clientno = p_clientno;

  COMMIT;
END;
/

--test
BEGIN
  client_update_sp(
    p_clientno => 'C901',
    p_telno    => '555-9090',
    p_email    => 'updated.sarah@dreamhome.ca',
    p_maxrent  => 2000
  );
END;
/

-- Then confirm:
SELECT * FROM DH_Client WHERE clientno = 'C901';




----------------------------------------------


--LIVE DEMO TEST
--ADD NEW STAFF
SELECT * FROM DH_Staff ORDER BY staffno DESC;


--Update Staff Info
SELECT * FROM DH_Staff WHERE staffno = 'TT03';  

--ADD NEW CLIENT
SELECT * FROM DH_Client ORDER BY clientno DESC;


--UPDATE CLIENT
SELECT * FROM DH_Client WHERE clientno = 'TT01';

--ADD NEW BRANCH
SELECT * FROM DH_Branch ORDER BY Branchno DESC;


--GET BRANCH ADDRESS
SELECT get_branch_address_fn('B099') FROM dual;



