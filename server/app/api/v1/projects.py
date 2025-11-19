from fastapi import APIRouter, HTTPException, status
from server.app.modules.projects import ProjectBase, ProjectCreate, ProjectUpdate, ProjectResponse
from datetime import datetime

router = APIRouter(
    prefix="/projects",
    tags=["projects"]
)

projects_db = {}
project_id_counter = 1

@router.get("", response_model=list[ProjectResponse])
async def get_all_projects():
    return list(projects_db.values())

@router.get("/{project_id}", response_model=ProjectResponse)
async def get_project(project_id: int):
    project = projects_db.get(project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project

@router.post("", response_model=ProjectResponse, status_code=status.HTTP_201_CREATED)
async def create_project(project_create: ProjectCreate):
    global project_id_counter
    current_time = datetime.now()
    new_project = ProjectResponse(
        id=project_id_counter,
        name=project_create.name,
        #x_api_key=generate_api_key(),
        #leeds_id=generate_leads_id(project_id_counter),
        created_at=current_time,
        updated_at=current_time
    )
    projects_db[project_id_counter] = new_project
    project_id_counter += 1
    return new_project

@router.put("/{project_id}", response_model=ProjectResponse)
async def update_project(project_id: int, project_update: ProjectUpdate):
    if project_id not in projects_db:
        raise HTTPException(status_code=404, detail="Project not found")
    return None

@router.delete("/{project_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_project(project_id: int):
    if project_id not in projects_db:
        raise HTTPException(status_code=404, detail="Project not found")
    del projects_db[project_id]
    return None