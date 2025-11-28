import requests
import time
import random

LEADS_API_URL = "http://127.0.0.1:8000/api/v1/leads/"

# Сначала получим список созданных проектов
def get_projects():
    try:
        response = requests.get("http://127.0.0.1:8000/api/v1/projects/")
        if response.status_code == 200:
            return response.json()
        else:
            print(f"Ошибка получения проектов: {response.status_code}")
            return []
    except Exception as e:
        print(f"Ошибка: {e}")
        return []


projects = get_projects()
print(f"Найдено проектов: {len(projects)}")

# Список пользователей (взяты из вашей базы данных)
users = [
    {"id": 1, "email": "asdsadsd@example.com", "first_name": "asdsadasd", "last_name": "asdsad"},
    {"id": 3, "email": "user11@example.com", "first_name": "Николай", "last_name": "Борисов"},
    {"id": 4, "email": "user12@example.com", "first_name": "Марина", "last_name": "Яковлева"},
    {"id": 5, "email": "user13@example.com", "first_name": "Виктор", "last_name": "Григорьев"},
    {"id": 6, "email": "user14@example.com", "first_name": "Оксана", "last_name": "Романова"},
    {"id": 7, "email": "user15@example.com", "first_name": "Геннадий", "last_name": "Воробьев"},
    {"id": 8, "email": "user16@example.com", "first_name": "Лариса", "last_name": "Сергеева"},
    {"id": 9, "email": "user17@example.com", "first_name": "Станислав", "last_name": "Кузьмин"},
    {"id": 10, "email": "user18@example.com", "first_name": "Валентина", "last_name": "Фролова"},
    {"id": 11, "email": "moderator1@example.com", "first_name": "Артем", "last_name": "Волков"},
    {"id": 12, "email": "moderator2@example.com", "first_name": "Юлия", "last_name": "Алексеева"},
    {"id": 13, "email": "moderator3@example.com", "first_name": "Павел", "last_name": "Лебедев"},
    {"id": 14, "email": "moderator4@example.com", "first_name": "Анна", "last_name": "Семенова"},
    {"id": 15, "email": "moderator5@example.com", "first_name": "Михаил", "last_name": "Егоров"},
    {"id": 16, "email": "moderator6@example.com", "first_name": "Екатерина", "last_name": "Павлова"},
    {"id": 17, "email": "moderator7@example.com", "first_name": "Роман", "last_name": "Козлов"},
    {"id": 18, "email": "moderator8@example.com", "first_name": "Светлана", "last_name": "Орлова"},
    {"id": 19, "email": "moderator9@example.com", "first_name": "Владимир", "last_name": "Андреев"},
    {"id": 20, "email": "moderator10@example.com", "first_name": "Людмила", "last_name": "Макарова"},
    {"id": 21, "email": "user1@example.com", "first_name": "Александр", "last_name": "Захаров"},
    {"id": 22, "email": "user2@example.com", "first_name": "Ирина", "last_name": "Соловьева"},
    {"id": 23, "email": "user3@example.com", "first_name": "Николай", "last_name": "Борисов"},
    {"id": 24, "email": "user4@example.com", "first_name": "Марина", "last_name": "Яковлева"},
    {"id": 25, "email": "user5@example.com", "first_name": "Виктор", "last_name": "Григорьев"},
    {"id": 26, "email": "user6@example.com", "first_name": "Оксана", "last_name": "Романова"},
    {"id": 27, "email": "user7@example.com", "first_name": "Геннадий", "last_name": "Воробьев"},
    {"id": 28, "email": "user8@example.com", "first_name": "Лариса", "last_name": "Сергеева"},
    {"id": 29, "email": "user9@example.com", "first_name": "Станислав", "last_name": "Кузьмин"},
    {"id": 30, "email": "user10@example.com", "first_name": "Валентина", "last_name": "Фролова"},
    {"id": 31, "email": "manager1@company.com", "first_name": "Александр", "last_name": "Иванов"},
    {"id": 32, "email": "manager2@company.com", "first_name": "Елена", "last_name": "Петрова"},
    {"id": 33, "email": "manager3@company.com", "first_name": "Дмитрий", "last_name": "Сидоров"},
    {"id": 34, "email": "manager4@company.com", "first_name": "Ольга", "last_name": "Кузнецова"},
    {"id": 35, "email": "manager5@company.com", "first_name": "Сергей", "last_name": "Васильев"},
    {"id": 36, "email": "manager6@company.com", "first_name": "Наталья", "last_name": "Смирнова"},
    {"id": 37, "email": "manager7@company.com", "first_name": "Андрей", "last_name": "Попов"},
    {"id": 38, "email": "manager8@company.com", "first_name": "Ирина", "last_name": "Морозова"},
    {"id": 39, "email": "manager9@company.com", "first_name": "Михаил", "last_name": "Новиков"},
    {"id": 40, "email": "manager10@company.com", "first_name": "Татьяна", "last_name": "Федорова"},
    {"id": 41, "email": "client41@example.com", "first_name": "Антон", "last_name": "Медведев"},
    {"id": 42, "email": "client42@example.com", "first_name": "Ксения", "last_name": "Виноградова"},
    {"id": 43, "email": "operator43@example.com", "first_name": "Аркадий", "last_name": "Зайцев"},
    {"id": 44, "email": "client44@example.com", "first_name": "Вероника", "last_name": "Тихонова"},
    {"id": 45, "email": "manager45@company.com", "first_name": "Галина", "last_name": "Данилова"},
    {"id": 46, "email": "client46@example.com", "first_name": "Евгений", "last_name": "Белов"},
    {"id": 47, "email": "operator47@example.com", "first_name": "Жанна", "last_name": "Ефимова"},
    {"id": 48, "email": "client48@example.com", "first_name": "Захар", "last_name": "Комаров"},
    {"id": 49, "email": "manager49@company.com", "first_name": "Инна", "last_name": "Осипова"},
    {"id": 50, "email": "client50@example.com", "first_name": "Константин", "last_name": "Макаров"},
    {"id": 51, "email": "operator51@example.com", "first_name": "Любовь", "last_name": "Ковалева"},
    {"id": 52, "email": "client52@example.com", "first_name": "Максим", "last_name": "Ильин"},
    {"id": 53, "email": "manager53@company.com", "first_name": "Надежда", "last_name": "Гаврилова"},
    {"id": 54, "email": "client54@example.com", "first_name": "Олег", "last_name": "Титов"},
    {"id": 55, "email": "operator55@example.com", "first_name": "Полина", "last_name": "Кудрявцева"},
    {"id": 56, "email": "client56@example.com", "first_name": "Раиса", "last_name": "Жукова"},
    {"id": 57, "email": "manager57@company.com", "first_name": "Семен", "last_name": "Никитин"},
    {"id": 58, "email": "client58@example.com", "first_name": "Ульяна", "last_name": "Савченко"},
    {"id": 59, "email": "operator59@example.com", "first_name": "Федор", "last_name": "Лазарев"},
    {"id": 60, "email": "client60@example.com", "first_name": "Эдуард", "last_name": "Брагин"},
    {"id": 61, "email": "manager61@company.com", "first_name": "Юрий", "last_name": "Антипов"},
    {"id": 62, "email": "client62@example.com", "first_name": "Яна", "last_name": "Власова"},
    {"id": 63, "email": "operator63@example.com", "first_name": "Борис", "last_name": "Маслов"},
    {"id": 64, "email": "client64@example.com", "first_name": "Василиса", "last_name": "Исакова"},
    {"id": 65, "email": "manager65@company.com", "first_name": "Георгий", "last_name": "Гордеев"},
    {"id": 66, "email": "client66@example.com", "first_name": "Дарья", "last_name": "Киселева"},
    {"id": 67, "email": "operator67@example.com", "first_name": "Егор", "last_name": "Михеев"},
    {"id": 68, "email": "client68@example.com", "first_name": "Зоя", "last_name": "Панова"},
    {"id": 69, "email": "manager69@company.com", "first_name": "Игорь", "last_name": "Рыбаков"},
    {"id": 70, "email": "client70@example.com", "first_name": "Кира", "last_name": "Суханова"},
    {"id": 71, "email": "operator71@example.com", "first_name": "Леонид", "last_name": "Фомин"},
    {"id": 72, "email": "client72@example.com", "first_name": "Маргарита", "last_name": "Ширяева"},
    {"id": 73, "email": "manager73@company.com", "first_name": "Никита", "last_name": "Щербаков"},
    {"id": 74, "email": "client74@example.com", "first_name": "Оксана", "last_name": "Королева"},
    {"id": 75, "email": "operator75@example.com", "first_name": "Петр", "last_name": "Ершов"},
    {"id": 76, "email": "client76@example.com", "first_name": "Регина", "last_name": "Носкова"},
    {"id": 77, "email": "manager77@company.com", "first_name": "Степан", "last_name": "Быков"},
    {"id": 78, "email": "client78@example.com", "first_name": "Ульяна", "last_name": "Мельникова"},
    {"id": 79, "email": "operator79@example.com", "first_name": "Филипп", "last_name": "Колесников"},
    {"id": 80, "email": "client80@example.com", "first_name": "Эльвира", "last_name": "Карпова"},
    {"id": 81, "email": "client81@example.com", "first_name": "Анатолий", "last_name": "Беляев"},
    {"id": 82, "email": "operator82@example.com", "first_name": "Валерия", "last_name": "Горшкова"},
    {"id": 83, "email": "manager83@company.com", "first_name": "Григорий", "last_name": "Логинов"},
    {"id": 84, "email": "client84@example.com", "first_name": "Диана", "last_name": "Евдокимова"},
    {"id": 85, "email": "client85@example.com", "first_name": "Евдокия", "last_name": "Третьякова"},
    {"id": 86, "email": "operator86@example.com", "first_name": "Зинаида", "last_name": "Соболева"},
    {"id": 87, "email": "manager87@company.com", "first_name": "Илларион", "last_name": "Федотов"},
    {"id": 88, "email": "client88@example.com", "first_name": "Клавдия", "last_name": "Дементьева"},
    {"id": 89, "email": "client89@example.com", "first_name": "Лев", "last_name": "Крылов"},
    {"id": 90, "email": "operator90@example.com", "first_name": "Майя", "last_name": "Терентьева"},
    {"id": 91, "email": "manager91@company.com", "first_name": "Нестор", "last_name": "Коновалов"},
    {"id": 92, "email": "client92@example.com", "first_name": "Олеся", "last_name": "Силина"},
    {"id": 93, "email": "client93@example.com", "first_name": "Прохор", "last_name": "Власов"},
    {"id": 94, "email": "operator94@example.com", "first_name": "Рада", "last_name": "Маркова"},
    {"id": 95, "email": "manager95@company.com", "first_name": "Савелий", "last_name": "Филиппов"},
    {"id": 96, "email": "client96@example.com", "first_name": "Тамара", "last_name": "Комарова"},
    {"id": 97, "email": "client97@example.com", "first_name": "Урсула", "last_name": "Абрамова"},
    {"id": 98, "email": "operator98@example.com", "first_name": "Фаина", "last_name": "Мартынова"},
    {"id": 99, "email": "manager99@company.com", "first_name": "Харитон", "last_name": "Лыткин"},
    {"id": 100, "email": "client100@example.com", "first_name": "Цветана", "last_name": "Воронцова"}
]

print(f"Загружено пользователей: {len(users)}")

# Динамические поля для лидов
companies = ["СтройГарант", "Городские решения", "ИнвестПроект", "ТехноСтрой", "Архитектурное бюро",
             "Девелоперская компания", "ИнфраСтрой"]
budgets = ["500000", "1000000", "2500000", "5000000", "10000000", "25000000"]
sources = ["сайт", "рекомендация", "холодный звонок", "выставка", "соцсети"]
statuses = ["new", "in_progress", "closed"]


def create_leads():
    total_created = 0
    for project in projects:
        project_id = project['id']
        project_name = project['name']

        # Создаем 3-5 лидов для каждого проекта
        num_leads = random.randint(3, 5)

        for i in range(num_leads):
            user = random.choice(users)
            status = random.choice(statuses)

            lead_data = {
                "project_id": project_id,
                "name": f"{user['first_name']} {user['last_name']}",
                "phone": f"+7{random.randint(900, 999)}{random.randint(1000000, 9999999)}",
                "email": user['email'],
                "dynamic_fields": {
                    "company": random.choice(companies),
                    "budget": random.choice(budgets),
                    "source": random.choice(sources),
                    "urgency": random.choice(["низкая", "средняя", "высокая"]),
                    "meeting_scheduled": random.choice([True, False])
                },
                "status": status,
                "comment": get_comment(project_name, status, user['first_name'])
            }

            try:
                response = requests.post(LEADS_API_URL, json=lead_data)
                if response.status_code == 200:
                    print(f"✅ Создан лид для проекта '{project_name}': {user['first_name']} {user['last_name']}")
                    total_created += 1
                else:
                    print(f"⚠️ Ошибка {response.status_code} при создании лида: {response.text}")
            except Exception as e:
                print(f"❌ Ошибка: {e}")

            # Задержка между запросами
            time.sleep(0.1)

    print(f"\n🎉 Всего создано лидов: {total_created}")


def get_comment(project_name, status, user_name):
    comments = {
        "new": [
            f"Клиент {user_name} заинтересован в проекте '{project_name}'. Требуется первичная консультация.",
            f"Новая заявка от {user_name} по проекту '{project_name}'. Необходимо связаться для уточнения деталей.",
            f"{user_name} оставил заявку на проект '{project_name}'. Ждет обратной связи."
        ],
        "in_progress": [
            f"С {user_name} проведена первичная консультация по проекту '{project_name}'. Готовит ТЗ.",
            f"Ведутся переговоры с {user_name} по проекту '{project_name}'. Обсуждение бюджета и сроков.",
            f"Для {user_name} подготовлено коммерческое предложение по проекту '{project_name}'."
        ],
        "closed": [
            f"Проект '{project_name}' для {user_name} успешно завершен. Клиент доволен результатом.",
            f"Сделка с {user_name} по проекту '{project_name}' не состоялась. Клиент выбрал другого подрядчика.",
            f"Проект '{project_name}' для {user_name} отложен. Клиент вернется к вопросу позже."
        ]
    }
    return random.choice(comments[status])


if __name__ == "__main__":
    create_leads()