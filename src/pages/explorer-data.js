// Curated Explorer publication state. Keep this independent of generated gallery census data.
// `origin` records the intended stable employee-authenticated host; it is not a readiness claim.
// Rendering fails closed unless state is operational or deployment_ready is explicitly true.
window.V3_EXPLORERS = {
  "carddemo": {
    "state": "unavailable",
    "visibility": "employee",
    "deployment_ready": false,
    "origin": "https://carddemo-explorer.corestory.ai",
    "snapshot": {
      "entity_count": 10326,
      "provenance": "retained-store readback"
    }
  },
  "kenobi-c2s": {
    "state": "unavailable",
    "visibility": "employee",
    "deployment_ready": false,
    "origin": "https://kenobi-explorer.corestory.ai"
  },
  "idempiere": {
    "state": "unavailable",
    "visibility": "employee",
    "deployment_ready": false,
    "origin": "https://idempiere-explorer.corestory.ai",
    "snapshot": {
      "entity_count": 5808,
      "provenance": "complete PostgreSQL snapshot 0dc1eb89-ca05-4afb-82c4-d13fe9101658"
    }
  },
  "gitea": {
    "state": "unavailable",
    "visibility": "employee",
    "deployment_ready": false,
    "origin": "https://gitea-explorer.corestory.ai",
    "snapshot": {
      "entity_count": 6424,
      "provenance": "complete PostgreSQL snapshot 01a149a3-ce75-717b-9318-4bb88432a850"
    }
  },
  "openrct2": {
    "state": "unavailable",
    "visibility": "employee",
    "deployment_ready": false,
    "origin": "https://openrct2-explorer.corestory.ai",
    "snapshot": {
      "entity_count": 7822,
      "provenance": "complete PostgreSQL snapshot 01a14f5d-5a8a-707b-8728-7a876fd6a1a9"
    }
  },
  "contoso-traders": {
    "state": "unavailable",
    "visibility": "employee",
    "deployment_ready": false,
    "origin": "https://contoso-traders-explorer.corestory.ai",
    "snapshot": {
      "entity_count": 1049,
      "provenance": "complete PostgreSQL snapshot 01a14ad2-e9e5-7275-9e55-cd400246ee6d"
    }
  },
  "tailwindtraders-pointofsale": {
    "state": "unavailable",
    "visibility": "employee",
    "deployment_ready": false,
    "origin": "https://tailwindtraders-pointofsale-explorer.corestory.ai",
    "snapshot": {
      "entity_count": 295,
      "provenance": "complete PostgreSQL snapshot 01a14acd-3f9e-738e-80a7-41970b4e0f15"
    }
  },
  "idempiere-reimagined": {
    "state": "source-selected",
    "visibility": "public-source",
    "deployment_ready": false,
    "origin": null
  },
  "quarkus": {
    "state": "ingestion-planned",
    "visibility": "employee",
    "deployment_ready": false,
    "origin": null
  },
  "resteasy": {
    "state": "ingestion-planned",
    "visibility": "employee",
    "deployment_ready": false,
    "origin": null
  },
  "camel": {
    "state": "ingestion-planned",
    "visibility": "employee",
    "deployment_ready": false,
    "origin": null
  },
  "activemq": {
    "state": "ingestion-planned",
    "visibility": "employee",
    "deployment_ready": false,
    "origin": null
  }
};
