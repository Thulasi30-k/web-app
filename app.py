from flask import Flask, render_template, request, redirect, url_for, flash
from datetime import datetime, date
import uuid

app = Flask(__name__)
app.secret_key = "savory-bistro-secret-2024"

BOOKINGS = {}
TABLES = {
    "T1": {"capacity": 2, "location": "Window",       "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80"},
    "T2": {"capacity": 2, "location": "Window",       "image": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"},
    "T3": {"capacity": 4, "location": "Center",       "image": "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80"},
    "T4": {"capacity": 4, "location": "Center",       "image": "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80"},
    "T5": {"capacity": 6, "location": "Terrace",      "image": "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&q=80"},
    "T6": {"capacity": 8, "location": "Private Room", "image": "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80"},
}

TIME_SLOTS = ["12:00", "12:30", "13:00", "13:30",
              "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"]


def is_table_available(table_id, d, t):
    return not any(b["table_id"] == table_id and b["date"] == d
                   and b["time"] == t and b["status"] == "confirmed"
                   for b in BOOKINGS.values())


@app.route("/", methods=["GET", "POST"])
def index():
    if request.method == "POST":
        name = request.form.get("name", "").strip()
        email = request.form.get("email", "").strip()
        phone = request.form.get("phone", "").strip()
        bdate = request.form.get("date", "").strip()
        btime = request.form.get("time", "").strip()
        guests = request.form.get("guests", "2").strip()
        table_id = request.form.get("table_id", "").strip()
        note = request.form.get("special_request", "").strip()

        errors = []
        if not name: errors.append("Please enter your name.")
        if not email or "@" not in email: errors.append("Please enter a valid email.")
        if not phone: errors.append("Please enter your phone number.")
        if not bdate:
            errors.append("Please choose a date.")
        else:
            try:
                if datetime.strptime(bdate, "%Y-%m-%d").date() < date.today():
                    errors.append("Date cannot be in the past.")
            except ValueError:
                errors.append("Invalid date.")
        if btime not in TIME_SLOTS: errors.append("Please pick a valid time.")
        if table_id not in TABLES: errors.append("Please select a table.")

        try:
            guests_int = int(guests)
            if not 1 <= guests_int <= 8:
                errors.append("Guests must be 1–8.")
        except ValueError:
            guests_int = 0
            errors.append("Invalid guest count.")

        if not errors and guests_int > TABLES[table_id]["capacity"]:
            errors.append("Table can't fit that many guests.")
        if not errors and not is_table_available(table_id, bdate, btime):
            errors.append("That table is already booked for this slot.")

        if errors:
            for e in errors: flash(e, "error")
            return render_template("index.html", tables=TABLES, time_slots=TIME_SLOTS,
                                   form=request.form, booking=None)

        booking_id = str(uuid.uuid4())[:8].upper()
        BOOKINGS[booking_id] = {
            "id": booking_id, "name": name, "email": email, "phone": phone,
            "date": bdate, "time": btime, "guests": guests_int,
            "table_id": table_id, "table_location": TABLES[table_id]["location"],
            "table_image": TABLES[table_id]["image"],
            "special_request": note, "status": "confirmed",
            "created_at": datetime.now().isoformat(timespec="seconds"),
        }
        return render_template("index.html", tables=TABLES, time_slots=TIME_SLOTS,
                               form={}, booking=BOOKINGS[booking_id])

    return render_template("index.html", tables=TABLES, time_slots=TIME_SLOTS,
                           form={}, booking=None)


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
