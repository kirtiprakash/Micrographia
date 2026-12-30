# SMLM Data Atlas: publishing workflow

Google Drive is the private working repository; this GitHub repository contains **public metadata only**. The website reads `data/datasets.json` when the Atlas opens. GitHub Pages does not have access to the private Drive account and no OAuth tokens, API keys or private folder IDs belong in source code.

## Repository layout in Drive

- 01_SMLM_Datasets: STORM, PALM, DNA-PAINT, MINFLUX, Simulated_Datasets
- 02_Reference_Materials: Books, Research_Papers, Technical_Manuals
- 03_Benchmarks: Localisation, Drift_Correction, Clustering, Resolution_Estimation
- 04_Calibration: PSF, Fiducial_Markers, Camera_Characterisation
- 05_Teaching: Notebooks, Practical_Exercises, Protocols
- 06_Research: Experimental_Data, Processed_Data, Code
- 07_Metadata: Dataset_Catalogue, Licences, Provenance

Use a separate dataset-named subfolder per experiment containing raw data, localisations, reconstructions and a README when appropriate. Keep raw acquisitions immutable. Record units, acquisition parameters, localisation columns, processing software/version, citation, licence, creator and checksums (SHA-256). Use OME-TIFF / OME-Zarr for images where practical; preserve original file formats and units.

## Approval and release

1. Verify provenance, rights and consent for public distribution. Never upload or share subscription-only books, confidential data or unpublished work through the public Atlas without appropriate authorisation.
2. In Drive, share only the approved individual data file or dedicated release subfolder as Viewer. Do not share the repository root or private research folders.
3. Test the file link in a signed-out browser. Confirm download or preview works and the licence permits intended use.
4. Create a record in `data/datasets.json` following the template below. The manifest itself is public; never put private entries or secrets in it, even if marked private.
5. Run `node tests/check-datasets.cjs`, review the change, commit and deploy. Update the private catalogue in Drive to track publication.
6. For archival datasets, consider depositing a versioned release with a DOI and link to that official source.

Example structure (illustrative placeholders, not a real catalogue entry):

```json
{
  "id": "unique-dataset-id",
  "title": "Descriptive dataset title",
  "visibility": "public",
  "technique": "DNA-PAINT",
  "kind": "experimental",
  "specimen": "Biological specimen",
  "description": "What was measured and what files are provided",
  "attribution": "Creators, institution, year",
  "licence": "SPDX identifier or exact licence name and terms",
  "doi": "DOI if available",
  "acquisition": "Instrument, fluorophore, acquisition settings, units",
  "provenance": "Source and processing history",
  "files": [{"label":"Localisations","format":"CSV","url":"https://example.org/approved-file"}]
}
```

The URL above is a placeholder; do not add it to the published manifest. Allowed techniques: STORM, PALM, DNA-PAINT, MINFLUX, Simulated. Allowed kinds: experimental, simulated.

## Future synchronisation

This initial implementation uses a manually curated, version-controlled catalogue. Automatic Drive integration would need a dedicated, least-privilege service identity with read access to an approved release folder only, protected GitHub Actions secrets, and explicit validation before publication. Do not grant or use broad access to the private Drive repository. The static site needs no login or exposed API credential.
