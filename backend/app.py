from flask import Flask
from flask_cors import CORS
from config import config
from extensions import db, jwt, mail


import os
from flask import Flask, redirect

def create_app(config_name='default'):
    frontend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'frontend'))
    app = Flask(__name__, static_folder=frontend_dir, static_url_path='')
    app.config.from_object(config[config_name])

    @app.route('/')
    def index():
        return redirect('/auth/login.html')
    app.config.from_object(config[config_name])

    # Extensions
    db.init_app(app)
    jwt.init_app(app)
    mail.init_app(app)
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # Register blueprints
    from routes.auth          import auth_bp
    from routes.projects      import projects_bp
    from routes.tasks         import tasks_bp
    from routes.freelancers   import freelancers_bp
    from routes.clients       import clients_bp
    from routes.timelogs      import timelogs_bp
    from routes.deliverables  import deliverables_bp
    from routes.invoices      import invoices_bp
    from routes.payments      import payments_bp
    from routes.notifications import notifications_bp
    from routes.reviews       import reviews_bp
    from routes.disputes      import disputes_bp
    from routes.admin         import admin_bp

    app.register_blueprint(auth_bp,          url_prefix='/api/auth')
    app.register_blueprint(projects_bp,      url_prefix='/api/projects')
    app.register_blueprint(tasks_bp,         url_prefix='/api/tasks')
    app.register_blueprint(freelancers_bp,   url_prefix='/api/freelancers')
    app.register_blueprint(clients_bp,       url_prefix='/api/clients')
    app.register_blueprint(timelogs_bp,      url_prefix='/api/timelogs')
    app.register_blueprint(deliverables_bp,  url_prefix='/api/deliverables')
    app.register_blueprint(invoices_bp,      url_prefix='/api/invoices')
    app.register_blueprint(payments_bp,      url_prefix='/api/payments')
    app.register_blueprint(notifications_bp, url_prefix='/api/notifications')
    app.register_blueprint(reviews_bp,       url_prefix='/api/reviews')
    app.register_blueprint(disputes_bp,      url_prefix='/api/disputes')
    app.register_blueprint(admin_bp,         url_prefix='/api/admin')

    # Generic error handlers
    @app.errorhandler(400)
    def bad_request(e):
        return {'error': 'Bad request', 'message': str(e)}, 400

    @app.errorhandler(401)
    def unauthorized(e):
        return {'error': 'Unauthorized'}, 401

    @app.errorhandler(403)
    def forbidden(e):
        return {'error': 'Forbidden — insufficient permissions'}, 403

    @app.errorhandler(404)
    def not_found(e):
        return {'error': 'Resource not found'}, 404

    @app.errorhandler(500)
    def server_error(e):
        return {'error': 'Internal server error'}, 500

    # JWT error handlers
    @jwt.unauthorized_loader
    def missing_token(reason):
        return {'error': 'Missing or invalid token', 'reason': reason}, 401

    @jwt.expired_token_loader
    def expired_token(jwt_header, jwt_data):
        return {'error': 'Token has expired'}, 401

    @jwt.invalid_token_loader
    def invalid_token(reason):
        return {'error': 'Invalid token', 'reason': reason}, 422

    return app


if __name__ == '__main__':
    app = create_app('development')
    with app.app_context():
        db.create_all()
    app.run(debug=True, host='0.0.0.0', port=5000)
