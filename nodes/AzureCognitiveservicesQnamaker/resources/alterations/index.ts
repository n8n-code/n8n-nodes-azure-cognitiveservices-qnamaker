import type { INodeProperties } from 'n8n-workflow';

export const alterationsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Alterations"
					]
				}
			},
			"options": [
				{
					"name": "Alterations Get",
					"value": "Alterations Get",
					"action": "Download alterations from runtime.",
					"description": "Download alterations from runtime.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/alterations"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /alterations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alterations"
					],
					"operation": [
						"Alterations Get"
					]
				}
			}
		},
];
