const { Router } = require('express');
const controller = require('../controllers/taskController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = Router();
router.use(authMiddleware); // protege todas as rotas abaixo

router.get('/', controller.list);
router.post('/', controller.create);
router.get('/:id', controller.show);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;