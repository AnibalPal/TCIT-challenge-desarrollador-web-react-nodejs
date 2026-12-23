--
-- PostgreSQL database dump
--

-- Dumped from database version 18.7
-- Dumped by pg_dump version 18.7

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

ALTER TABLE IF EXISTS ONLY public.posts DROP CONSTRAINT IF EXISTS posts_pkey;
DROP TABLE IF EXISTS public.posts;
SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: posts; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.posts (
    id integer NOT NULL,
    nombre character varying(80) NOT NULL,
    descripcion character varying(200) NOT NULL
);


--
-- Name: posts_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.posts ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.posts_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Data for Name: posts; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.posts (id, nombre, descripcion) OVERRIDING SYSTEM VALUE VALUES (25, 'Juan', 'Mi primer post');
INSERT INTO public.posts (id, nombre, descripcion) OVERRIDING SYSTEM VALUE VALUES (26, 'Pedro', 'Buenas tardes');
INSERT INTO public.posts (id, nombre, descripcion) OVERRIDING SYSTEM VALUE VALUES (27, 'Diego', 'Probando el sistema');
INSERT INTO public.posts (id, nombre, descripcion) OVERRIDING SYSTEM VALUE VALUES (28, 'Camila', 'Hola como estan');
INSERT INTO public.posts (id, nombre, descripcion) OVERRIDING SYSTEM VALUE VALUES (29, 'Constanza', 'Alguien ha visto a mi perro');


--
-- Name: posts_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.posts_id_seq', 29, true);


--
-- Name: posts posts_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.posts
    ADD CONSTRAINT posts_pkey PRIMARY KEY (id);


--
-- PostgreSQL database dump complete
--

