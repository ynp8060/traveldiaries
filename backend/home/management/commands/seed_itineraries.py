from django.core.management.base import BaseCommand
from home.models import Destination, ItineraryDay

DATA = {
    "Ladakh": [
        ("Arrival in Leh and acclimatization", "Arrive at Leh airport and transfer to your hotel. At about 3,500 m, rest and drink plenty of water. Evening stroll through Leh Market.", "Leh"),
        ("Leh local sightseeing", "Visit Shanti Stupa, Leh Palace, Hall of Fame museum, Magnetic Hill and the Sangam where the Indus and Zanskar meet.", "Leh"),
        ("Leh to Nubra Valley via Khardung La", "Drive over Khardung La pass to Nubra. Visit Diskit Monastery and the Hunder sand dunes, with an optional camel ride.", "Nubra Valley"),
        ("Nubra Valley to Pangong Lake", "Scenic drive via Shyok to Pangong Lake. Watch the lake change colour through the evening.", "Pangong Lake camp"),
        ("Pangong Lake to Leh via Chang La", "Sunrise at the lake, then drive back to Leh over Chang La, stopping at Thiksey or Hemis Monastery if time permits.", "Leh"),
        ("Departure from Leh", "Breakfast, last-minute shopping, then transfer to the airport.", ""),
    ],
    "Switzerland": [
        ("Arrival in Zurich and transfer to Lucerne", "Arrive in Zurich and travel to Lucerne. Walk the Chapel Bridge, the old town and the lakeside promenade.", "Lucerne"),
        ("Mount Titlis excursion", "Cable car up Mount Titlis for glacier views, the ice cave and the Cliff Walk. Free evening in Lucerne.", "Lucerne"),
        ("Lucerne to Interlaken", "Scenic route along Lake Brienz to Interlaken, set between two lakes. Optional boat ride or paragliding view.", "Interlaken"),
        ("Jungfraujoch, Top of Europe", "Cogwheel train up to Jungfraujoch (3,454 m) with the Sphinx observatory, Aletsch Glacier views and snow plateau.", "Interlaken"),
        ("Interlaken to Zermatt and Gornergrat", "Travel by train to Zermatt, a car-free village. Take the Gornergrat railway for views of the Matterhorn.", "Zermatt"),
        ("Departure", "Morning at leisure in Zermatt, then train to Zurich airport for departure.", ""),
    ],
    "Santorini": [
        ("Arrival and Fira", "Arrive and check in. Explore Fira's caldera-edge streets, cafes and shops, then watch your first Aegean sunset.", "Fira"),
        ("Oia and the caldera", "Visit the blue-domed churches and white lanes of Oia, walk to the castle ruins and catch the famous Oia sunset.", "Fira"),
        ("Volcano, beaches and wine", "Boat trip to the volcano and hot springs, then Red Beach, Perissa black sand beach and a winery tasting.", "Fira"),
        ("Departure", "Breakfast, last photos by the caldera and transfer to the airport or port.", ""),
    ],
    "Barcelona": [
        ("Arrival and the Gothic Quarter", "Arrive and check in. Walk Las Ramblas, the Boqueria market and the narrow lanes of the Gothic Quarter, then tapas for dinner.", "Barcelona"),
        ("Gaudi's Barcelona", "Visit Sagrada Familia, Park Guell and Casa Batllo, the highlights of Gaudi's work.", "Barcelona"),
        ("Montjuic and the beach", "Cable car up Montjuic for city views, then Barceloneta beach and the Magic Fountain show in the evening.", "Barcelona"),
        ("Montserrat day trip", "Excursion to Montserrat mountain and its monastery, then back to the city for a free evening.", "Barcelona"),
        ("Departure", "Last-minute shopping and transfer to the airport.", ""),
    ],
    "New York": [
        ("Arrival and Times Square", "Arrive and check in. Visit Times Square and Rockefeller Center, with night views from Top of the Rock.", "Manhattan"),
        ("Statue of Liberty and Downtown", "Ferry to the Statue of Liberty and Ellis Island, visit the 9/11 Memorial, then walk the Brooklyn Bridge at sunset.", "Manhattan"),
        ("Central Park and Fifth Avenue", "Stroll through Central Park, visit the Met Museum, shop along Fifth Avenue and see the Empire State Building.", "Manhattan"),
        ("Departure", "Breakfast, a final walk and transfer to the airport.", ""),
    ],
    "Cape Town": [
        ("Arrival and V&A Waterfront", "Arrive and check in. Spend the evening at the V&A Waterfront with harbour views and dinner.", "Cape Town"),
        ("Table Mountain and Camps Bay", "Cable car up Table Mountain, then Camps Bay beach and sunset at Signal Hill.", "Cape Town"),
        ("Cape Peninsula", "Drive Chapman's Peak, see the penguins at Boulders Beach and visit Cape Point and the Cape of Good Hope.", "Cape Town"),
        ("Cape Winelands", "Day trip to Stellenbosch and Franschhoek for vineyard tours and tastings.", "Cape Town"),
        ("Robben Island, Bo-Kaap and Kirstenbosch", "Visit Robben Island, the colourful Bo-Kaap streets and Kirstenbosch Botanical Garden.", "Cape Town"),
        ("Departure", "Breakfast and transfer to the airport.", ""),
    ],
}


class Command(BaseCommand):
    help = "Load day-wise itineraries for each destination"

    def handle(self, *args, **options):
        for keyword, days in DATA.items():
            dest = Destination.objects.filter(title__icontains=keyword).first()
            if not dest:
                self.stdout.write(self.style.WARNING(f"No destination matching '{keyword}'"))
                continue
            dest.itinerary_days.all().delete()  # safe to re-run
            for n, (title, desc, stay) in enumerate(days, start=1):
                ItineraryDay.objects.create(
                    destination=dest, day_number=n,
                    title=title, description=desc, overnight_stay=stay,
                )
            self.stdout.write(self.style.SUCCESS(f"{dest.title}: {len(days)} days added"))