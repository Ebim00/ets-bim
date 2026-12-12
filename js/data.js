/* Zentrale Inhalte. Veröffentlichte Adressen dauerhaft erhalten.
   youtubeUrl: vollständiger YouTube-Link.
   Projektdateien: files mit id, title, description und filename unter assets/projekte/<slug>/. */
window.SITE = {
  "meta": {
    "sheet": "A-00",
    "rev": "D",
    "date": "2026-11",
    "scale": "Digital",
    "project": "BIM / CAFM / DIGITALES BAUEN"
  },
  "siteUrl": "https://ets-bim.de/",
  "sections": [
    {
      "id": "hero",
      "nav": "Intro",
      "axis": "A",
      "code": "A-01"
    },
    {
      "id": "about",
      "nav": "Über mich",
      "axis": "B",
      "code": "A-02"
    },
    {
      "id": "skills",
      "nav": "Kompetenzen",
      "axis": "C",
      "code": "A-03"
    },
    {
      "id": "projects",
      "nav": "Projekte",
      "axis": "D",
      "code": "A-04"
    },
    {
      "id": "videos",
      "nav": "Videos",
      "axis": "E",
      "code": "A-05"
    },
    {
      "id": "publications",
      "nav": "Arbeiten",
      "axis": "F",
      "code": "A-06"
    },
    {
      "id": "contact",
      "nav": "Kontakt",
      "axis": "G",
      "code": "A-07"
    }
  ],
  "persona": {
    "name": "Elias ter Schmitten",
    "title": "BIM · CAFM · Digitales Bauen",
    "tagline": "Vom zweidimensionalen Plan zum vernetzten Modell – und weiter in den Gebäudebetrieb.",
    "location": "",
    "email": "",
    "phone": "",
    "languages": [],
    "socials": [],
    "availability": "Fachlicher Austausch zu BIM, parametrischer Modellierung und digitalem Gebäudebetrieb.",
    "bioLong": [
      "Ich beschäftige mich mit der Frage, wie aus vorhandenen Bauplänen nutzbare digitale Bauwerksinformationen werden. Mein Schwerpunkt liegt auf Building Information Modeling (BIM), strukturierten Bauteildaten und der Verbindung zum Computer-Aided Facility Management (CAFM).",
      "Im Studium der Baubetriebswirtschaft (B. Eng.) habe ich diese Themen an konkreten Aufgaben bearbeitet: von der parametrischen Modellierung einer Grünbrücke mit Dynamo und Revit bis zur Überführung eines CAD-geplanten Schulgebäudes in ein attribuiertes BIM-Modell.",
      "Meine Bachelorarbeit verbindet Modellierung und Gebäudebetrieb im Kontext öffentlicher Liegenschaften. Am Beispiel eines Schulgebäudes untersuche ich den Weg von CAD über Revit und das offene Austauschformat IFC bis zu exemplarischen Betriebsabläufen in Dalux FM."
    ],
    "stats": [
      {
        "value": "2",
        "unit": "",
        "label": "dokumentierte BIM-Projekte"
      },
      {
        "value": "2D → 3D",
        "unit": "",
        "label": "vom Plan zum Bauwerksmodell"
      },
      {
        "value": "IFC",
        "unit": "",
        "label": "Verbindung zwischen Modell und Betrieb"
      },
      {
        "value": "3",
        "unit": "",
        "label": "exemplarische Betriebsabläufe"
      }
    ],
    "highlights": [
      "BIM-Modellierung auf Grundlage vorhandener CAD-Pläne",
      "Parametrische Geometrien und wiederverwendbare Revit-Familien",
      "Betriebsbezogene Attribute, Property Sets und IFC-Export",
      "BIM und CAFM für den öffentlichen Gebäudebetrieb"
    ]
  },
  "skills": [
    {
      "name": "Modellierung & Parametrik",
      "tag": "IfcApplication",
      "description": "Geometrie aus Plangrundlagen entwickeln und anpassbar aufbauen.",
      "items": [
        {
          "name": "Autodesk Revit",
          "note": "Architektur & Bauteilfamilien"
        },
        {
          "name": "Dynamo",
          "note": "Parametrische Referenzgeometrie"
        },
        {
          "name": "CAD-Plangrundlagen",
          "note": "Überführung in BIM-Modelle"
        }
      ]
    },
    {
      "name": "Informationen & Austausch",
      "tag": "IfcPropertySet",
      "description": "Bauteile mit strukturierten Informationen für ihre spätere Nutzung verbinden.",
      "items": [
        {
          "name": "IFC",
          "note": "Modellaustausch & Export"
        },
        {
          "name": "Property Sets",
          "note": "Bestands- & Prozessdaten"
        },
        {
          "name": "Parameter-Mapping",
          "note": "Revit-Attribute im IFC-Schema"
        }
      ]
    },
    {
      "name": "Digitaler Gebäudebetrieb",
      "tag": "IfcAsset",
      "description": "Modellinformationen für konkrete Aufgaben im Facility Management nutzen.",
      "items": [
        {
          "name": "Dalux FM",
          "note": "Produkte, Assets & Rollen"
        },
        {
          "name": "Instandsetzung",
          "note": "Meldung bis Bearbeitung"
        },
        {
          "name": "Betriebsorganisation",
          "note": "Umzüge & wiederkehrende Aufträge"
        }
      ]
    },
    {
      "name": "Dokumentation & Vermittlung",
      "tag": "IfcDocument",
      "description": "Arbeitsschritte nachvollziehbar dokumentieren und Ergebnisse anschaulich erklären.",
      "items": [
        {
          "name": "Wissenschaftliche Ausarbeitung",
          "note": "Methodik & Bewertung"
        },
        {
          "name": "Projektpräsentation",
          "note": "Modelle & Arbeitsabläufe"
        },
        {
          "name": "D5 Render",
          "note": "Visualisierung der Grünbrücke"
        }
      ]
    }
  ],
  "projects": [
    {
      "slug": "gruenbruecke",
      "image": {
        "src": "assets/images/gruenbruecke-render.webp",
        "alt": "Visualisierung der begrünten Bogenbrücke über eine mehrspurige Straße",
        "width": 1920,
        "height": 1080
      },
      "title": "Grünbrücke als BIM-Modellprojekt",
      "client": "Hochschulprojekt · Ingenieurpraktikum",
      "role": "Parametrische Modellierung, Attribuierung & Dokumentation",
      "year": "2025",
      "location": "Hochschulprojekt",
      "type": "Infrastruktur / Landschaft & Bauwerk",
      "size": "Grünbrücke",
      "status": "Dokumentiertes Modellprojekt",
      "videoCollection": "gruenbruecke",
      "summary": "Aus zweidimensionalen Ausführungsplänen entsteht das digitale Modell einer Grünbrücke: mit parametrischer Referenzgeometrie, strukturierten Attributen und Visualisierung.",
      "contributions": [
        "Referenzgeometrie für Haupt-, Neben- und Querbinder sowie das Gelände mit Dynamo erstellt",
        "Bauteile auf Grundlage des Referenzgerüsts in Revit modelliert",
        "Attribute in Anlehnung an BIM-Hamburg sowie LBP- und LAP-Property-Sets des BIM-Objektkatalogs Landschaft_Freianlagen zugeordnet",
        "Das Dynamo-Skript und die Modellierungsschritte schriftlich erläutert"
      ],
      "outcomes": [
        "Parametrisch anpassbares Referenzgerüst und modelliertes Bauwerk",
        "Verbindung von Bauwerksgeometrie und Informationen der Landschaftsplanung",
        "Visualisierung mit D5 Render und Dokumentation des Workflows"
      ],
      "tools": [
        "Dynamo",
        "Autodesk Revit",
        "IFC",
        "D5 Render"
      ],
      "tags": [
        "Grünbrücke",
        "Parametrik",
        "Landschaftsplanung"
      ],
      "files": []
    },
    {
      "slug": "bachelorarbeit",
      "image": {
        "src": "assets/images/bachelorarbeit-tga-architektur.webp",
        "alt": "Schnittansicht des Schulgebäudes mit Architektur und farbig dargestellter technischer Gebäudeausrüstung",
        "width": 1920,
        "height": 1307
      },
      "title": "Vom CAD-Plan zum digitalen Gebäudebetrieb",
      "client": "Bachelorarbeit · Baubetriebswirtschaft",
      "role": "Modellierung, Attribuierung & exemplarische CAFM-Umsetzung",
      "year": "2025–2026",
      "location": "Neuenhaus · Grafschaft Bentheim",
      "type": "Bildungsbau / BIM & CAFM",
      "size": "Schulgebäude",
      "status": "Bachelorarbeit",
      "videoCollection": "bachelorarbeit",
      "summary": "Ein CAD-geplanter Anbau des Lise-Meitner-Gymnasiums wird zum attribuierten BIM-Modell und zur Grundlage für exemplarische Abläufe in Dalux FM.",
      "contributions": [
        "Architekturmodell aus den CAD-Ausführungsplänen in Revit erstellt",
        "Projektspezifische Fenster als parametrische, wiederverwendbare Revit-Familie aufgebaut",
        "Vorhandenes TGA-Modell aufbereitet und mit dem Architekturmodell zusammengeführt",
        "Betriebsbezogene Attribute strukturiert und eine IFC-Exportkonfiguration mit Parameter-Mapping vorbereitet",
        "Produkte, Assets und Benutzerrollen in Dalux FM eingerichtet"
      ],
      "outcomes": [
        "Architekturmodell, aufbereitetes TGA-Modell und parametrische Fensterfamilie",
        "Exemplarische Umsetzung von Instandsetzung, Umzugsmanagement und wiederkehrenden Arbeitsaufträgen",
        "Bewertung der geometrischen und alphanumerischen Informationsgrundlage sowie der Übertragbarkeit auf weitere Liegenschaften"
      ],
      "tools": [
        "Autodesk Revit",
        "IFC",
        "Dalux FM"
      ],
      "tags": [
        "Bachelorarbeit",
        "Öffentlicher Gebäudebetrieb",
        "CAFM"
      ],
      "files": []
    }
  ],
  "publications": [
    {
      "title": "Überführung eines CAD-geplanten Schulgebäudes in ein attribuiertes BIM-Modell zur Integration in das Facility Management – im BIM-Anwendungsfall „Betreiben“",
      "type": "Bachelorarbeit",
      "venue": "Studiengang Baubetriebswirtschaft (B. Eng.)",
      "year": "2026",
      "coAuthors": [],
      "abstract": "Entwicklung und exemplarische Umsetzung eines Workflows von vorhandenen CAD-Ausführungsplänen über ein mit betriebsrelevanten Attributen angereichertes BIM-Modell bis zur Nutzung in Dalux FM. Betrachtet werden die Informationsgrundlage und die Übertragbarkeit auf weitere öffentliche Liegenschaften.",
      "href": "projekte/bachelorarbeit/",
      "tags": [
        "BIM",
        "IFC",
        "CAFM"
      ]
    },
    {
      "title": "3D-Modellierung und Attribuierung einer Grünbrücke als Ausgleichsmaßnahme",
      "type": "Projektarbeit",
      "venue": "BIM-Modellprojekt · Ingenieurpraktikum",
      "year": "2025",
      "coAuthors": [],
      "abstract": "Dokumentation des parametrischen Referenzgerüsts in Dynamo, der Modellierung in Revit und der Attribuierung unter Einbeziehung der Landschaftsplanung.",
      "href": "projekte/gruenbruecke/",
      "tags": [
        "Dynamo",
        "Revit",
        "Grünbrücke"
      ]
    }
  ],
  "videoCollections": [
    {
      "slug": "bachelorarbeit",
      "title": "Bachelorarbeit · BIM & CAFM",
      "kicker": "Vom Plan in den Betrieb",
      "description": "Begleitende Erklärvideos zum Workflow der Bachelorarbeit: Modellierung, Informationsübergabe und exemplarische Betriebsabläufe.",
      "project": "bachelorarbeit",
      "videos": [
        {
          "id": "instandsetzung",
          "title": "Anwendungsszenario 1 · Instandsetzung",
          "description": "Instandsetzung in Dalux FM: vom gemeldeten Mangel über den Arbeitsauftrag bis zur Bearbeitung am zugehörigen Asset.",
          "transcript": "",
          "youtubeUrl": "https://youtu.be/PgGjz3wiZKM"
        },
        {
          "id": "umzugsmanagement",
          "title": "Anwendungsszenario 2 · Umzugsmanagement",
          "description": "Umzugsmanagement in Dalux FM anhand der Gebäude-, Raum- und Inventarinformationen.",
          "transcript": "",
          "youtubeUrl": "https://youtu.be/WpswdKZQ6ps"
        },
        {
          "id": "wiederkehrende-auftraege",
          "title": "Anwendungsszenario 3 · Wiederkehrende Arbeitsaufträge",
          "description": "Wiederkehrende Arbeitsaufträge in Dalux FM: regelmäßige Aufgaben planen und mit Checklisten bearbeiten.",
          "transcript": "",
          "youtubeUrl": "https://youtu.be/c7BOuIe1IRg"
        },
        {
          "id": "fensterfamilie",
          "title": "Parametrische Fensterfamilie",
          "description": "Aufbau und Parametrisierung der projektspezifischen Fensterfamilie in Autodesk Revit.",
          "transcript": "",
          "youtubeUrl": ""
        }
      ]
    },
    {
      "slug": "gruenbruecke",
      "title": "Grünbrücke · Parametrik & BIM",
      "kicker": "Von der Referenzkurve zum Bauwerk",
      "description": "Ein eigener Bereich für künftige Projekteinblicke zur Modellierung und Attribuierung der Grünbrücke.",
      "project": "gruenbruecke",
      "videos": []
    }
  ],
  "redirects": [
    {
      "from": "videos/bachelorarbeit/modellierung/",
      "to": "videos/bachelorarbeit/"
    },
    {
      "from": "videos/bachelorarbeit/ifc-attribute/",
      "to": "videos/bachelorarbeit/"
    }
  ]
};
