import bpy
import bmesh
from mathutils import Vector

def clear_scene():
    """Clear all mesh objects from the scene"""
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
    
def create_kart():
    """Create a low-poly stylized racing kart"""
    
    # Clear the scene first
    clear_scene()
    
    # Create kart body
    bpy.ops.mesh.primitive_cube_add(size=2, location=(0, 0, 0.5))
    body = bpy.context.active_object
    body.name = "KartBody"
    
    # Scale to make it kart-shaped
    body.scale = (0.8, 1.5, 0.4)
    bpy.ops.object.transform_apply(scale=True)
    
    # Add subdivision for smoother look
    modifier = body.modifiers.new("Subdivision", 'SUBSURF')
    modifier.levels = 1
    
    # Create wheels
    wheel_positions = [
        (-0.6, 0.8, 0),   # Front left
        (0.6, 0.8, 0),    # Front right
        (-0.6, -0.8, 0),  # Rear left
        (0.6, -0.8, 0)    # Rear right
    ]
    
    wheels = []
    for i, pos in enumerate(wheel_positions):
        bpy.ops.mesh.primitive_cylinder_add(
            vertices=16,
            radius=0.3,
            depth=0.2,
            location=pos,
            rotation=(0, 1.5708, 0)  # Rotate 90 degrees on Y axis
        )
        wheel = bpy.context.active_object
        wheel.name = f"Wheel_{i+1}"
        wheels.append(wheel)
    
    # Create seat
    bpy.ops.mesh.primitive_cube_add(size=0.6, location=(0, -0.2, 0.8))
    seat = bpy.context.active_object
    seat.name = "Seat"
    seat.scale = (1, 0.8, 1.2)
    bpy.ops.object.transform_apply(scale=True)
    
    # Create spoiler
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, -1.2, 1))
    spoiler = bpy.context.active_object
    spoiler.name = "Spoiler"
    spoiler.scale = (1.2, 0.1, 0.4)
    bpy.ops.object.transform_apply(scale=True)
    
    # Create materials
    create_kart_materials()
    
    # Apply materials
    body.data.materials.append(bpy.data.materials["KartBody_Material"])
    seat.data.materials.append(bpy.data.materials["Seat_Material"])
    spoiler.data.materials.append(bpy.data.materials["Spoiler_Material"])
    
    for wheel in wheels:
        wheel.data.materials.append(bpy.data.materials["Wheel_Material"])
    
    # Group all parts
    bpy.ops.object.select_all(action='DESELECT')
    body.select_set(True)
    seat.select_set(True)
    spoiler.select_set(True)
    for wheel in wheels:
        wheel.select_set(True)
    
    # Make body the active object
    bpy.context.view_layer.objects.active = body
    
    # Join all objects into one
    # bpy.ops.object.join()
    
    print("Kart model created successfully!")
    return body

def create_kart_materials():
    """Create materials for the kart"""
    
    # Body material (Green like in the game)
    if "KartBody_Material" not in bpy.data.materials:
        body_mat = bpy.data.materials.new(name="KartBody_Material")
        body_mat.use_nodes = True
        body_mat.node_tree.nodes["Principled BSDF"].inputs[0].default_value = (0.494, 0.827, 0.129, 1)  # #7ED321
        body_mat.node_tree.nodes["Principled BSDF"].inputs[7].default_value = 0.4  # Metallic
        body_mat.node_tree.nodes["Principled BSDF"].inputs[9].default_value = 0.3  # Roughness
    
    # Wheel material (Dark)
    if "Wheel_Material" not in bpy.data.materials:
        wheel_mat = bpy.data.materials.new(name="Wheel_Material")
        wheel_mat.use_nodes = True
        wheel_mat.node_tree.nodes["Principled BSDF"].inputs[0].default_value = (0.1, 0.1, 0.1, 1)  # Dark gray
        wheel_mat.node_tree.nodes["Principled BSDF"].inputs[9].default_value = 0.8  # Roughness
    
    # Seat material (Blue)
    if "Seat_Material" not in bpy.data.materials:
        seat_mat = bpy.data.materials.new(name="Seat_Material")
        seat_mat.use_nodes = True
        seat_mat.node_tree.nodes["Principled BSDF"].inputs[0].default_value = (0.2, 0.3, 0.8, 1)  # Blue
        seat_mat.node_tree.nodes["Principled BSDF"].inputs[9].default_value = 0.5  # Roughness
    
    # Spoiler material (Yellow accent)
    if "Spoiler_Material" not in bpy.data.materials:
        spoiler_mat = bpy.data.materials.new(name="Spoiler_Material")
        spoiler_mat.use_nodes = True
        spoiler_mat.node_tree.nodes["Principled BSDF"].inputs[0].default_value = (1, 0.894, 0.631, 1)  # #FFE4A1
        spoiler_mat.node_tree.nodes["Principled BSDF"].inputs[7].default_value = 0.6  # Metallic
        spoiler_mat.node_tree.nodes["Principled BSDF"].inputs[9].default_value = 0.2  # Roughness

def create_track_segment():
    """Create a simple track segment"""
    
    # Create track base
    bpy.ops.mesh.primitive_plane_add(size=20, location=(0, 0, -0.5))
    track = bpy.context.active_object
    track.name = "TrackSegment"
    
    # Scale to make it longer
    track.scale = (1, 3, 1)
    bpy.ops.object.transform_apply(scale=True)
    
    # Add track material
    if "Track_Material" not in bpy.data.materials:
        track_mat = bpy.data.materials.new(name="Track_Material")
        track_mat.use_nodes = True
        track_mat.node_tree.nodes["Principled BSDF"].inputs[0].default_value = (0.2, 0.2, 0.2, 1)  # Asphalt gray
        track_mat.node_tree.nodes["Principled BSDF"].inputs[9].default_value = 0.9  # Rough
    
    track.data.materials.append(bpy.data.materials["Track_Material"])
    
    # Create barriers
    barrier_positions = [(-10, 0, 0), (10, 0, 0)]
    for pos in barrier_positions:
        bpy.ops.mesh.primitive_cube_add(size=1, location=pos)
        barrier = bpy.context.active_object
        barrier.name = "Barrier"
        barrier.scale = (0.2, 60, 2)
        bpy.ops.object.transform_apply(scale=True)

def export_for_unity():
    """Export the model in FBX format for Unity"""
    filepath = "C:\\Users\\maiso\\Projects\\Unis.games\\unity_assets\\cosmic_kart.fbx"
    
    # Select all mesh objects
    bpy.ops.object.select_all(action='DESELECT')
    for obj in bpy.data.objects:
        if obj.type == 'MESH':
            obj.select_set(True)
    
    # Export as FBX
    bpy.ops.export_scene.fbx(
        filepath=filepath,
        use_selection=True,
        global_scale=1.0,
        apply_unit_scale=True,
        apply_scale_options='FBX_SCALE_ALL',
        axis_forward='-Z',
        axis_up='Y',
        mesh_smooth_type='FACE',
        use_mesh_modifiers=True,
        use_mesh_edges=False,
        use_custom_props=False
    )
    
    print(f"Model exported to: {filepath}")

# Run the script
if __name__ == "__main__":
    kart = create_kart()
    create_track_segment()
    
    # Set up camera for preview
    bpy.ops.object.camera_add(location=(5, -5, 3))
    camera = bpy.context.active_object
    camera.rotation_euler = (1.1, 0, 0.785)
    
    # Set up lighting
    bpy.ops.object.light_add(type='SUN', location=(0, 0, 10))
    light = bpy.context.active_object
    light.data.energy = 2
    
    print("Cosmic Racer kart and track created!")
    print("Ready to export for Unity using export_for_unity()")