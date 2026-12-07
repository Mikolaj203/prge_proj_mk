-- auto-generated definition
create table users
(
    id       smallserial
        constraint id_pk
            primary key,
    name     text,
    posts    integer,
    location text
);

alter table users
    owner to prge;

