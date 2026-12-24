"""
Seed Data Script for Populating Initial Recycling Centers and Scan Logs
"""

from database import engine, SessionLocal, init_db, RecyclingCenter, ScanResult

def seed():
    init_db()
    db = SessionLocal()

    if db.query(RecyclingCenter).count() == 0:
        centers = [
            RecyclingCenter(
                name="GreenTech Eco Recycling Hub",
                city="New Delhi",
                lat=28.6139,
                lng=77.2090,
                address="Okhla Industrial Area Phase III, New Delhi",
                accepted_plastics="PET,HDPE,LDPE,PP",
                phone="+91 11 2684 9901",
                hours="Mon - Sat: 9:00 AM - 6:30 PM"
            ),
            RecyclingCenter(
                name="EcoCycle Polymer Recovery Plant",
                city="Mumbai",
                lat=19.0760,
                lng=72.8777,
                address="MIDC Industrial Estate, Andheri East, Mumbai",
                accepted_plastics="PET,HDPE,LDPE,PP",
                phone="+91 22 2836 1144",
                hours="Mon - Sat: 9:30 AM - 7:00 PM"
            ),
            RecyclingCenter(
                name="Hasiru Dala Waste Management Center",
                city="Bengaluru",
                lat=12.9716,
                lng=77.5946,
                address="Jayanagar 4th Block, Bengaluru",
                accepted_plastics="PET,HDPE,LDPE,PP",
                phone="+91 80 2653 8812",
                hours="Mon - Sat: 9:00 AM - 6:00 PM"
            )
        ]
        db.add_all(centers)
        db.commit()
        print("Recycling centers seeded successfully.")

    db.close()

if __name__ == "__main__":
    seed()
