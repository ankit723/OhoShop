--
-- PostgreSQL database dump
--

\restrict MFVX1jEbaoAf58BFAzLNqTpWClGwidx8esb9h4dedmgOgBUbDgXtumh0mFn6SKT

-- Dumped from database version 18.3
-- Dumped by pg_dump version 18.3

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

--
-- Name: D_TYPE; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."D_TYPE" AS ENUM (
    'FIXED',
    'PERCENT'
);


ALTER TYPE public."D_TYPE" OWNER TO postgres;

--
-- Name: O_STATUS; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."O_STATUS" AS ENUM (
    'PENDING',
    'PROCESSING',
    'SHIPPED',
    'DELIVERED',
    'CANCELLED'
);


ALTER TYPE public."O_STATUS" OWNER TO postgres;

--
-- Name: P_STATUS; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."P_STATUS" AS ENUM (
    'ACTIVE',
    'OUT_OF_STOCK',
    'HIDDEN'
);


ALTER TYPE public."P_STATUS" OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: Category; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Category" (
    id integer NOT NULL,
    name text NOT NULL
);


ALTER TABLE public."Category" OWNER TO postgres;

--
-- Name: Category_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Category_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Category_id_seq" OWNER TO postgres;

--
-- Name: Category_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Category_id_seq" OWNED BY public."Category".id;


--
-- Name: Coupon; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Coupon" (
    code text NOT NULL,
    type public."D_TYPE" NOT NULL,
    value integer NOT NULL,
    min_order_amount integer DEFAULT 0 NOT NULL,
    usage_limit integer DEFAULT 1 NOT NULL,
    remaining_uses integer DEFAULT 1 NOT NULL,
    expires_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Coupon" OWNER TO postgres;

--
-- Name: Order; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Order" (
    id integer NOT NULL,
    customer text NOT NULL,
    phone text NOT NULL,
    total integer NOT NULL,
    status public."O_STATUS" DEFAULT 'PENDING'::public."O_STATUS" NOT NULL,
    coupon_code text,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL,
    adderess text
);


ALTER TABLE public."Order" OWNER TO postgres;

--
-- Name: Order_Item; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Order_Item" (
    id integer NOT NULL,
    unit_price integer NOT NULL,
    qty integer NOT NULL,
    subtotal integer NOT NULL,
    order_id integer NOT NULL,
    product_id integer NOT NULL
);


ALTER TABLE public."Order_Item" OWNER TO postgres;

--
-- Name: Order_Item_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Order_Item_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Order_Item_id_seq" OWNER TO postgres;

--
-- Name: Order_Item_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Order_Item_id_seq" OWNED BY public."Order_Item".id;


--
-- Name: Order_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Order_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Order_id_seq" OWNER TO postgres;

--
-- Name: Order_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Order_id_seq" OWNED BY public."Order".id;


--
-- Name: Product; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Product" (
    id integer NOT NULL,
    name text NOT NULL,
    price integer DEFAULT 0 NOT NULL,
    stock integer DEFAULT 0 NOT NULL,
    description text NOT NULL,
    image text,
    status public."P_STATUS" DEFAULT 'ACTIVE'::public."P_STATUS" NOT NULL,
    category_id integer NOT NULL
);


ALTER TABLE public."Product" OWNER TO postgres;

--
-- Name: Product_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."Product_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."Product_id_seq" OWNER TO postgres;

--
-- Name: Product_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."Product_id_seq" OWNED BY public."Product".id;


--
-- Name: User; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."User" (
    id integer NOT NULL,
    email text NOT NULL,
    password text NOT NULL
);


ALTER TABLE public."User" OWNER TO postgres;

--
-- Name: User_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."User_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."User_id_seq" OWNER TO postgres;

--
-- Name: User_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."User_id_seq" OWNED BY public."User".id;


--
-- Name: Category id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Category" ALTER COLUMN id SET DEFAULT nextval('public."Category_id_seq"'::regclass);


--
-- Name: Order id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Order" ALTER COLUMN id SET DEFAULT nextval('public."Order_id_seq"'::regclass);


--
-- Name: Order_Item id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Order_Item" ALTER COLUMN id SET DEFAULT nextval('public."Order_Item_id_seq"'::regclass);


--
-- Name: Product id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Product" ALTER COLUMN id SET DEFAULT nextval('public."Product_id_seq"'::regclass);


--
-- Name: User id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."User" ALTER COLUMN id SET DEFAULT nextval('public."User_id_seq"'::regclass);


--
-- Data for Name: Category; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Category" (id, name) FROM stdin;
1	Clothing
2	Electronics
3	Food
\.


--
-- Data for Name: Coupon; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Coupon" (code, type, value, min_order_amount, usage_limit, remaining_uses, expires_at) FROM stdin;
someting	FIXED	100	200	10	10	2026-05-20 00:00:00
hrhwrhtrhrb	PERCENT	55	5454	54	54	2026-05-20 00:00:00
hrthhrth	FIXED	6446	54	646	646	2026-05-21 00:00:00
\.


--
-- Data for Name: Order; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Order" (id, customer, phone, total, status, coupon_code, created_at, updated_at, adderess) FROM stdin;
1	Customer 1	7777777777	1000	DELIVERED	hrhwrhtrhrb	2026-05-17 19:36:10.709	2026-05-17 14:46:24.105	varanasi
\.


--
-- Data for Name: Order_Item; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Order_Item" (id, unit_price, qty, subtotal, order_id, product_id) FROM stdin;
1	1000	4	4000	1	1
\.


--
-- Data for Name: Product; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Product" (id, name, price, stock, description, image, status, category_id) FROM stdin;
3	hrwthwrth	0	54545	gwrtgwrvhrthvrwhv	\N	OUT_OF_STOCK	2
4	gergehg	0	463636	6hwrthrwhwrthr	/uploads/1779025063538-istockphoto-517188688-612x612.jpg	OUT_OF_STOCK	2
5	Collab Writer	0	10000	this is an online realtime coding while collaborating platfomr	/uploads/1779025839174-istockphoto-517188688-612x612.jpg	ACTIVE	1
6	rthrthrwth	0	646	berthbthrhr	/uploads/1779025895801-istockphoto-517188688-612x612.jpg	HIDDEN	2
1	Collab Writer	23423	10000	this is an online realtime coding while collaborating platfomr	/uploads/1779026171346-istockphoto-517188688-612x612.jpg	ACTIVE	1
2	Collab Writer	634634	10000	this is an online realtime coding while collaborating platfomr	/uploads/1779026183124-istockphoto-517188688-612x612.jpg	ACTIVE	3
\.


--
-- Data for Name: User; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."User" (id, email, password) FROM stdin;
1	admin@OhoShop.local	$2b$10$QN.eBsI6jB7TbSjdXNBy/e7ppcizP.vt3d/ySszYVofIVHpc06F6S
\.


--
-- Name: Category_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Category_id_seq"', 4, true);


--
-- Name: Order_Item_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Order_Item_id_seq"', 1, true);


--
-- Name: Order_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Order_id_seq"', 1, true);


--
-- Name: Product_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."Product_id_seq"', 6, true);


--
-- Name: User_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."User_id_seq"', 1, true);


--
-- Name: Category Category_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Category"
    ADD CONSTRAINT "Category_pkey" PRIMARY KEY (id);


--
-- Name: Coupon Coupon_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Coupon"
    ADD CONSTRAINT "Coupon_pkey" PRIMARY KEY (code);


--
-- Name: Order_Item Order_Item_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Order_Item"
    ADD CONSTRAINT "Order_Item_pkey" PRIMARY KEY (id);


--
-- Name: Order Order_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Order"
    ADD CONSTRAINT "Order_pkey" PRIMARY KEY (id);


--
-- Name: Product Product_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Product"
    ADD CONSTRAINT "Product_pkey" PRIMARY KEY (id);


--
-- Name: User User_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."User"
    ADD CONSTRAINT "User_pkey" PRIMARY KEY (id);


--
-- Name: Category_name_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Category_name_key" ON public."Category" USING btree (name);


--
-- Name: User_email_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "User_email_key" ON public."User" USING btree (email);


--
-- Name: Order_Item Order_Item_order_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Order_Item"
    ADD CONSTRAINT "Order_Item_order_id_fkey" FOREIGN KEY (order_id) REFERENCES public."Order"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Order_Item Order_Item_product_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Order_Item"
    ADD CONSTRAINT "Order_Item_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public."Product"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Order Order_coupon_code_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Order"
    ADD CONSTRAINT "Order_coupon_code_fkey" FOREIGN KEY (coupon_code) REFERENCES public."Coupon"(code) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Product Product_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Product"
    ADD CONSTRAINT "Product_category_id_fkey" FOREIGN KEY (category_id) REFERENCES public."Category"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- PostgreSQL database dump complete
--

\unrestrict MFVX1jEbaoAf58BFAzLNqTpWClGwidx8esb9h4dedmgOgBUbDgXtumh0mFn6SKT

