create or replace function add_review (usr as int, cont as varchar(500), rating as int, prod as int)
--what if we make our own status codes or do we just let it throw an error 
return varchar(255) AS
$$
DEClARE
orders
out varchar(255);
begin
--alright so what do we want to do
--1 we want to check that the user has purchased the product before
--2 we write it to the database
--3 error handling?

--yeah i think we need a temporary table or something like that unfortunately

if (
count(*) from  

)
select 