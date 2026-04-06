const Project = require('../models/Project');

const formatProject = (project, protocol, host, lang) => {
  const baseUrl = `${protocol}://${host}/uploads/`;
  const p = project.toJSON();

  // Helper to ensure we have an object
  const ensureObj = (val) => {
    if (typeof val === 'object' && val !== null) return val;
    if (typeof val === 'string') {
      try {
        return JSON.parse(val);
      } catch (e) {
        return {};
      }
    }
    return {};
  };

  const name = ensureObj(p.name);
  const description = ensureObj(p.description);
  const type = ensureObj(p.type);
  const img = ensureObj(p.img);

  // Formatting for locale if specified
  if (lang && ['ru', 'uz', 'en'].includes(lang)) {
    p.name = name[lang] || name['ru'] || "";
    p.description = description[lang] || description['ru'] || "";
    p.type = type[lang] || type['ru'] || "";
  } else {
    p.name = name;
    p.description = description;
    p.type = type;
  }

  if (img) {
    p.img = {
      title_img: img.title_img || "",
      images: Array.isArray(img.images) ? img.images : []
    };
  } else {
    p.img = { title_img: "", images: [] };
  }

  return p;
};

const parseI18nField = (field, currentLang, existing = { ru: "", uz: "", en: "" }, broadcast = false) => {
  if (typeof field === 'object' && field !== null) return { ...existing, ...field };
  if (typeof field === 'string') {
    try {
      const parsed = JSON.parse(field);
      if (typeof parsed === 'object' && parsed !== null) return { ...existing, ...parsed };
    } catch (e) {
      // Not JSON
    }
    const obj = { ...existing };
    if (broadcast) {
      obj.ru = field;
      obj.uz = field;
      obj.en = field;
    } else {
      obj[currentLang || 'ru'] = field;
    }
    return obj;
  }
  return existing;
};

exports.getProjects = async (req, res) => {
  const { type } = req.query;
  const where = {};
  
  // If we have type and no lang, it's a simple search
  // If we have both, we need to handle that.
  // Actually, type itself might be translatable, so searching by it is tricky.
  // We'll search for the type in the specific language or default ru
  if (type) {
    // This is simple exact match for the whole JSON field, which might not work.
    // In MySQL we could use JSON_UNQUOTE(JSON_EXTRACT(type, '$.ru'))
    // But for now let's keep it simple or skip type search if it's too complex for this MVP.
    // Let's at least ignore it for now or implement JSON search.
  }

  try {
    const projects = await Project.findAll();
    const formatted = projects.map(p => formatProject(p, req.protocol, req.get('host'), req.lang));
    
    // Manual filter for type after translation
    let result = formatted;
    if (type) {
      result = formatted.filter(p => p.type === type);
    }
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(formatProject(project, req.protocol, req.get('host'), req.lang));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.createProject = async (req, res) => {
  const { name, description, type } = req.body;
  const files = req.files;

  let title_img = "";
  let images = [];

  if (files) {
    if (files['title_img']) {
      title_img = files['title_img'][0].filename;
    }
    if (files['images']) {
      images = files['images'].map(f => f.filename);
    }
  }

  try {
    const project = await Project.create({
      name: parseI18nField(name, req.lang),
      description: parseI18nField(description, req.lang),
      type: parseI18nField(type, req.lang, { ru: "", uz: "", en: "" }, true),
      img: { title_img, images }
    });
    res.status(201).json(formatProject(project, req.protocol, req.get('host'), req.lang));
  } catch (error) {
    res.status(400).json({ message: 'Bad request', error: error.message });
  }
};

exports.updateProject = async (req, res) => {
  const { id } = req.params;
  const { name, description, type } = req.body;
  const files = req.files;

  try {
    const project = await Project.findByPk(id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    let imgData = { ...project.img };
    if (files) {
      if (files['title_img']) imgData.title_img = files['title_img'][0].filename;
      if (files['images']) imgData.images = files['images'].map(f => f.filename);
    }

    await project.update({
      name: parseI18nField(name, req.lang, project.name),
      description: parseI18nField(description, req.lang, project.description),
      type: parseI18nField(type, req.lang, project.type, true),
      img: imgData
    });

    res.json(formatProject(project, req.protocol, req.get('host'), req.lang));
  } catch (error) {
    res.status(400).json({ message: 'Bad request', error: error.message });
  }
};

exports.deleteProject = async (req, res) => {
  const { id } = req.params;

  try {
    const project = await Project.findByPk(id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    await project.destroy();
    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
