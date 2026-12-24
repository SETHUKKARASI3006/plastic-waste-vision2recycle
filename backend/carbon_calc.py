"""
Carbon Footprint & Polymer Density Calculation Engine for Plastic Disposal Scenarios
Calculates greenhouse gas emissions (kg CO2e) for Recycled, Landfilled, and Incinerated plastics.
"""

POLYMER_DENSITIES = {
    "PET": 1.38,   # g/cm^3
    "HDPE": 0.95,
    "PVC": 1.38,
    "LDPE": 0.92,
    "PP": 0.90,
    "PS": 1.05,
    "OTHER": 1.20
}

PLASTIC_EMISSION_FACTORS = {
    "PET": {"recycled": 0.45, "landfill": 1.85, "incinerate": 2.95, "decomp_years": 450},
    "HDPE": {"recycled": 0.52, "landfill": 1.70, "incinerate": 2.80, "decomp_years": 100},
    "PVC": {"recycled": 0.90, "landfill": 2.40, "incinerate": 4.10, "decomp_years": 500},
    "LDPE": {"recycled": 0.60, "landfill": 1.90, "incinerate": 2.75, "decomp_years": 500},
    "PP": {"recycled": 0.55, "landfill": 1.80, "incinerate": 2.85, "decomp_years": 300},
    "PS": {"recycled": 1.10, "landfill": 2.60, "incinerate": 3.80, "decomp_years": 500},
    "OTHER": {"recycled": 1.25, "landfill": 2.80, "incinerate": 3.50, "decomp_years": 1000},
}

def estimate_mass_from_bbox(plastic_type: str, bbox: list) -> float:
    """Estimates mass using bounding box dimensions and polymer density rho"""
    density = POLYMER_DENSITIES.get(plastic_type.upper(), 1.10)
    w = bbox[2] if len(bbox) > 2 else 200
    h = bbox[3] if len(bbox) > 3 else 300
    
    width_cm = w * 0.055
    height_cm = h * 0.055
    thickness_cm = 0.06
    surface_area_cm2 = 2 * (width_cm * height_cm) + 2 * (width_cm * width_cm)
    volume_cm3 = surface_area_cm2 * thickness_cm
    return max(5.0, round(volume_cm3 * density, 1))

def calculate_carbon_footprint(plastic_type: str, weight_grams: float) -> dict:
    factors = PLASTIC_EMISSION_FACTORS.get(plastic_type.upper(), PLASTIC_EMISSION_FACTORS["OTHER"])
    mass_kg = weight_grams / 1000.0

    co2_recycled = round(mass_kg * factors["recycled"], 4)
    co2_landfill = round(mass_kg * factors["landfill"], 4)
    co2_incinerate = round(mass_kg * factors["incinerate"], 4)
    co2_saved = round(co2_landfill - co2_recycled, 4)

    return {
        "recycled_co2_kg": co2_recycled,
        "landfill_co2_kg": co2_landfill,
        "incinerate_co2_kg": co2_incinerate,
        "net_co2_saved_kg": co2_saved,
        "decomp_years": factors["decomp_years"]
    }
