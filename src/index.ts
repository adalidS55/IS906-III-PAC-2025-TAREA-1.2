import { ContactList } from "./models/ContactList";
import { ContactView } from "./views/ContactView";
import { ContactController } from "./controllers/ContactController";

const contactList = new ContactList();
const contactView = new ContactView();
const contactController = new ContactController(contactList, contactView);

// 1. Mostrar Lista Inicial (vacía)
contactController.showContacts();

// 2. Agregar 5 nuevos contactos
contactController.add('Mario Perez', 'marioperez@example.com', '9457-2534');
contactController.add('Roberto Gómez', 'roberto.gomez@example.com', '2298-4103');
contactController.add('Elena Ramirez', 'eramirez@example.com', '9934-5821');
contactController.add('Javier Torres', 'jtorres@example.com', '7105-3367');
contactController.add('Ana Mendoza', 'ana.mendoza@example.com', '3020-6945');

// 3. Mostrar Lista Actualizada
contactController.showContacts();

// 4. Eliminar un contacto (por ID)
contactController.remove(3);

// 5. Eliminar un contacto que no existe (por ID)
contactController.remove(7);

// 6. Mostrar Lista Final
contactController.showContacts();