
const users = [
  {
    "id": 1,
    "Name": "Leanne Graham",
    "Benutzername": "Bret",
    "E-Mail": "Sincere@april.biz",
    "Adresse": {
      "Straße": "Kulas Light",
      "Suite": "Wohnung 556",
      "Stadt": "Gwenborough",
      "Postleitzahl": "92998-3874",
      "geo": {
        "lat": "-37.3159",
        "lng": "81.1496"
      }
    },
    "Telefon": "1-770-736-8031 x56442",
    "Website": "hildegard.org",
    "Firma": {
      "Name": "Romaguera-Crona",
      "catchPhrase": "Mehrschichtiges Client-Server-Neuronales Netz",
      "bs": "Echtzeit-E-Märkte nutzen"
    }
  },
  {
    "id": 2,
    "Name": "Ervin Howell",
    "Benutzername": "Antonette",
    "E-Mail": "Shanna@melissa.tv",
    "Adresse": {
      "Straße": "Victor Plains",
      "Suite": "Suite 879",
      "Stadt": "Wisokyburgh",
      "Postleitzahl": "90566-7771",
      "geo": {
        "lat": "-43.9509",
        "lng": "-34.4618"
      }
    },
    "Telefon": "010-692-6593 x09125",
    "Website": "anastasia.net",
    "Firma": {
      "Name": "Deckow-Crist",
      "catchPhrase": "Proaktive didaktische Notfallplanung",
      "bs": "Skalierbare Lieferketten synergisieren"
    }
  },
  {
    "id": 3,
    "Name": "Clementine Bauch",
    "Benutzername": "Samantha",
    "E-Mail": "Nathan@yesenia.net",
    "Adresse": {
      "Straße": "Douglas Extension",
      "Suite": "Suite 847",
      "Stadt": "McKenziehaven",
      "Postleitzahl": "59590-4157",
      "geo": {
        "lat": "-68.6102",
        "lng": "-47.0653"
      }
    },
    "Telefon": "1-463-123-4447",
    "Website": "ramiro.info",
    "Firma": {
      "Name": "Romaguera-Jacobson",
      "catchPhrase": "Persönliche zweigeteilte Schnittstelle",
      "bs": "Strategische Anwendungen für die elektronische Unterstützung"
    }
  },
  {
    "id": 4,
    "Name": "Patricia Lebsack",
    "Benutzername": "Karianne",
    "E-Mail": "Julianne.OConner@kory.org",
    "Adresse": {
      "Straße": "Hoeger Mall",
      "Suite": "Wohnung 692",
      "Stadt": "South Elvis",
      "Postleitzahl": "53919-4257",
      "geo": {
        "lat": "29.4572",
        "lng": "-164.2990"
      }
    },
    "Telefon": "493-170-9623 x156",
    "Website": "kale.biz",
    "Firma": {
      "Name": "Robel-Corkery",
      "catchPhrase": "Mehrstufige Null-Toleranz-Produktivität",
      "bs": "Übergang zu hochmodernen Webdiensten"
    }
  },
  {
    "id": 5,
    "Name": "Chelsey Dietrich",
    "Benutzername": "Kamren",
    "E-Mail": "Lucio_Hettinger@annie.ca",
    "Adresse": {
      "Straße": "Skiles Walks",
      "Suite": "Suite 351",
      "Stadt": "Roscoeview",
      "Postleitzahl": "33263",
      "geo": {
        "lat": "-31.8129",
        "lng": "62.5342"
      }
    },
    "Telefon": "(254)954-1289",
    "Website": "demarco.info",
    "Firma": {
      "Name": "Keebler LLC",
      "catchPhrase": "Benutzerzentrierte, fehlertolerante Lösung",
      "bs": "Revolutionierung von End-to-End-Systemen"
    }
  },
  {
    "id": 6,
    "Name": "Frau Dennis Schulist",
    "Benutzername": "Leopoldo_Corkery",
    "E-Mail": "Karley_Dach@jasper.info",
    "Adresse": {
      "Straße": "Norberto Crossing",
      "Suite": "Wohnung 950",
      "Stadt": "South Christy",
      "Postleitzahl": "23505-1337",
      "geo": {
        "lat": "-71.4197",
        "lng": "71.7478"
      }
    },
    "Telefon": "1-477-935-8478 x6430",
    "Website": "ola.org",
    "Firma": {
      "Name": "Considine-Lockman",
      "catchPhrase": "Synchronisierte Benutzeroberfläche für das Endergebnis",
      "bs": "e-enable innovative applications"
    }
  },
  {
    "id": 7,
    "Name": "Kurtis Weissnat",
    "Benutzername": "Elwyn.Skiles",
    "E-Mail": "Telly.Hoeger@billy.biz",
    "Adresse": {
      "Straße": "Rex Trail",
      "Suite": "Suite 280",
      "Stadt": "Howemouth",
      "Postleitzahl": "58804-1099",
      "geo": {
        "lat": "24.8918",
        "lng": "21.8984"
      }
    },
    "Telefon": "210.067.6132",
    "Website": "elvis.io",
    "Firma": {
      "Name": "Johns Group",
      "catchPhrase": "Konfigurierbare Multimedia-Taskforce",
      "bs": "Generierung von E-Tailern für Unternehmen"
    }
  },
  {
    "id": 8,
    "Name": "Nicholas Runolfsdottir V",
    "Benutzername": "Maxime_Nienow",
    "E-Mail": "Sherwood@rosamond.me",
    "Adresse": {
      "Straße": "Ellsworth Summit",
      "Suite": "Suite 729",
      "Stadt": "Aliyaview",
      "Postleitzahl": "45169",
      "geo": {
        "lat": "-14.3990",
        "lng": "-120.7677"
      }
    },
    "Telefon": "586.493.6943 x140",
    "Website": "jacynthe.com",
    "Firma": {
      "Name": "Abernathy Group",
      "catchPhrase": "Implementiertes Sekundärkonzept",
      "bs": "e-enable erweiterbare E-Tailer"
    }
  },
  {
    "id": 9,
    "Name": "Glenna Reichert",
    "Benutzername": "Delphine",
    "E-Mail": "Chaim_McDermott@dana.io",
    "Adresse": {
      "Straße": "Dayna Park",
      "Suite": "Suite 449",
      "Stadt": "Bartholomebury",
      "Postleitzahl": "76495-3109",
      "geo": {
        "lat": "24.6463",
        "lng": "-168.8889"
      }
    },
    "Telefon": "(775)976-6794 x41206",
    "Website": "conrad.com",
    "Firma": {
      "Name": "Yost and Sons",
      "catchPhrase": "Umschaltbares, kontextbasiertes Projekt",
      "bs": "Aggregierte Echtzeittechnologien"
    }
  },
  {
    "id": 10,
    "Name": "Clementina DuBuque",
    "Benutzername": "Moriah.Stanton",
    "E-Mail": "Rey.Padberg@karina.biz",
    "Adresse": {
      "Straße": "Kattie Turnpike",
      "Suite": "Suite 198",
      "Stadt": "Lebsackbury",
      "Postleitzahl": "31428-2261",
      "geo": {
        "lat": "-38.2386",
        "lng": "57.2232"
      }
    },
    "Telefon": "024-648-3804",
    "Website": "ambrose.net",
    "Firma": {
      "Name": "Hoeger LLC",
      "catchPhrase": "Zentralisierte, befähigte Taskforce",
      "bs": "Ziel-End-to-End-Modelle"
    }
  }
];

export default users;
