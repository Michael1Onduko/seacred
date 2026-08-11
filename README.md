#SeaCred
A credential verification platform for Kenya's maritime sector-built to help seafarers, verifying bodies, and administrators manage certification records digitally.
## 1. Overview 
Kenyan seafarers rely on paper-based or fragmented systems to prove their certifications (STCW, Medical certificates, seaman's books) to manning agencies and maritime authorities. SeaCred digitizes this process with a role-based platform where seafarers upload documents, verifiers review and approve them, and admins oversee the entire system.

## 2. Roles 
**Seafarer**- Uploads and tracks personal certification documents, views status (pending/verified/expired) via a dashboard.
**Verifier**- Reviews documents submitted by seafarers, approves or rejects them from a filtered review queue (KMA/manning agency staff use case).
**Admin**- Full system oversight: manages all users and documents across the platform  from a single dashboard with live stats.
All thre roles share a single login screen-the app automatically routes each user to their correct dashboard after authentication.

## 3. Tech stack
-**React**- component -based UI
-**Firebase**(Auth, Firestore planned- authentication and data storage 
-**Tailwind CSS** - styling
-**React-Router** - role-based routing

## 4. Status
in active development.
✔Login with Firebase Authentication
✔Seafarer Dashboard (document cards, status badges)
✔Verifier Dashboard (review queue, approve/reject actions)
✔Admin Dashboard (user management, system-wide document oversight)
⏳Firestore integration (currently using mock data; pending billing setup)
⏳M-pesa payment Integration for STCW course fee

## 5. About
Seacred is built by [Michael Onduko](https://github.com/Michael1Onduko), a marine engineering student and software developer,under his software brand **Novaris**. It's part of a broader long term vision -**Deep Tech Marine Africa**- to build East Africa's first marine tech ecosystem.
-
