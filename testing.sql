select s.id from public.sale_order s, public.sale_order_item i 
where member_id=3 
and s.id = i.sale_order_id
and i.product_id=2
and s.status='COMPLETED';
IF NOT EXISTS then
raise exception 'exit cond 1', p_code;
else 
raise exception 'exit cond 2', p_code;
end if;



