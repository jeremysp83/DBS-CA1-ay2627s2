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

;

--this is the one to get the list of eligible items for the user to review
create or replace function getEligible(id as int)
returns table(
--we wanna return the id of the product as well as the name
id int,
name varchar(255)
)
AS $$
BEGIN
    --make a temporary table of all the eligible product ids for reviewing
    create table #temp(
    ids int)
    --so now we have a temporary table the next thing we need to do is properly make it 
    return query select id,name from public.product p where 
END