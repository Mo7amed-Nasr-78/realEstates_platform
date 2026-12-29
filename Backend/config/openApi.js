const jsonRequest = (properties, required = Object.keys(properties)) => ({
	requestBody: {
		required: true,
		content: {
			"application/json": {
				schema: {
					type: "object",
					properties,
					required,
				},
			},
		},
	},
});

const endpoint = (summary, tag, { auth = false, status = "200", body } = {}) => ({
	summary,
	tags: [tag],
	...(auth ? { security: [{ bearerAuth: [] }] } : {}),
	...(body ?? {}),
	responses: {
		[status]: { description: "Request completed successfully." },
		default: { description: "Request failed." },
	},
});

const openApiDocument = {
	openapi: "3.1.0",
	info: {
		title: "Real Estates Platform API",
		version: "1.0.0",
		description:
			"REST API for authentication, users, properties, favorites, chat, bookings, and notifications.",
	},
	servers: [{ url: "/" }],
	components: {
		securitySchemes: {
			bearerAuth: {
				type: "http",
				scheme: "bearer",
				bearerFormat: "JWT",
			},
		},
	},
	paths: {
		"/auth/google": {
			get: endpoint("Start Google authentication", "Authentication", { status: "302" }),
		},
		"/auth/google/callback": {
			get: endpoint("Complete Google authentication", "Authentication"),
		},
		"/auth/facebook/callback": {
			post: endpoint("Complete Facebook authentication", "Authentication"),
		},
		"/auth/refresh": {
			post: endpoint("Refresh the access token", "Authentication"),
		},
		"/api/users/signup": {
			post: endpoint("Create an account", "Users", {
				status: "201",
				body: jsonRequest({
					name: { type: "string" },
					email: { type: "string", format: "email" },
					password: { type: "string", format: "password" },
				}),
			}),
		},
		"/api/users/signin": {
			post: endpoint("Sign in", "Users", {
				body: jsonRequest({
					email: { type: "string", format: "email" },
					password: { type: "string", format: "password" },
				}),
			}),
		},
		"/api/users/signout": {
			post: endpoint("Sign out", "Users", { auth: true }),
		},
		"/api/users/current": {
			get: endpoint("Get the current user", "Users", { auth: true }),
		},
		"/api/users/{id}/profile": {
			get: endpoint("Get a user profile", "Users"),
		},
		"/api/users/otp/verify": {
			post: endpoint("Verify a one-time password", "Users", {
				body: jsonRequest({
					otp: { type: "string" },
					token: { type: "string" },
				}),
			}),
		},
		"/api/users/online": {
			get: endpoint("Get online users", "Users"),
		},
		"/api/users/user-status": {
			post: endpoint("Update the current user's status", "Users", { auth: true }),
		},
		"/api/users/forgetpassword": {
			post: endpoint("Request a password reset", "Users", {
				body: jsonRequest({
					email: { type: "string", format: "email" },
				}),
			}),
		},
		"/api/users/resetpassword": {
			post: endpoint("Reset a password", "Users"),
		},
		"/api/users/update": {
			post: endpoint("Update the current user's profile", "Users", { auth: true }),
		},
		"/api/property/getAll": {
			get: endpoint("Search and list properties", "Properties"),
		},
		"/api/property/get": {
			get: endpoint("Get the current user's properties", "Properties", { auth: true }),
		},
		"/api/property/upload": {
			post: endpoint("Upload a property", "Properties", { auth: true }),
		},
		"/api/property/{id}/details": {
			get: endpoint("Get property details", "Properties"),
		},
		"/api/property/{id}/update": {
			patch: endpoint("Update a property", "Properties", { auth: true }),
		},
		"/api/property/{id}/delete": {
			delete: endpoint("Delete a property", "Properties", { auth: true }),
		},
		"/api/favorite/getAll": {
			get: endpoint("Get the current user's favorites", "Favorites", { auth: true }),
		},
		"/api/favorite/add": {
			post: endpoint("Add a favorite", "Favorites", { auth: true }),
		},
		"/api/favorite/remove": {
			post: endpoint("Remove a favorite", "Favorites", { auth: true }),
		},
		"/api/chat/create/{otherUserId}": {
			get: endpoint("Create or retrieve a conversation", "Chat", { auth: true }),
		},
		"/api/chat/{chatId}/messages": {
			get: endpoint("Get conversation messages", "Chat", { auth: true }),
		},
		"/api/chat/message/{otherUserId}": {
			post: endpoint("Send a message", "Chat", { auth: true }),
		},
		"/api/chat/message/{messageId}/read": {
			patch: endpoint("Mark a message as read", "Chat", { auth: true }),
		},
		"/api/chat/message/{id}": {
			delete: endpoint("Delete a message", "Chat", { auth: true }),
		},
		"/api/chat/conversations": {
			get: endpoint("List the current user's conversations", "Chat", { auth: true }),
		},
		"/api/booking/create": {
			post: endpoint("Create a booking", "Bookings", { auth: true }),
		},
		"/api/booking/get": {
			get: endpoint("Get the current user's bookings", "Bookings", { auth: true }),
		},
		"/api/booking/getAll": {
			get: endpoint("Get bookings", "Bookings", { auth: true }),
		},
		"/api/booking/receive": {
			get: endpoint("Get received bookings", "Bookings", { auth: true }),
		},
		"/api/booking/{id}/update": {
			post: endpoint("Update a booking", "Bookings", { auth: true }),
		},
		"/api/booking/{id}/delete": {
			delete: endpoint("Delete a booking", "Bookings", { auth: true }),
		},
		"/api/notification/get": {
			get: endpoint("Get notifications", "Notifications", { auth: true }),
		},
		"/api/notification/read": {
			put: endpoint("Mark notifications as read", "Notifications", { auth: true }),
		},
		"/api/notification/clearAll": {
			delete: endpoint("Clear all notifications", "Notifications", { auth: true }),
		},
	},
};

for (const [path, operations] of Object.entries(openApiDocument.paths)) {
	const parameters = Array.from(path.matchAll(/\{([^}]+)\}/g), ([, name]) => ({
		name,
		in: "path",
		required: true,
		schema: { type: "string" },
	}));

	if (parameters.length > 0) {
		for (const operation of Object.values(operations)) {
			operation.parameters = parameters;
		}
	}
}

export default openApiDocument;
